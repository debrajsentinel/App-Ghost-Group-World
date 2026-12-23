import tls from "node:tls";

function readResponse(socket) {
  return new Promise((resolve, reject) => {
    let buffer = "";
    const timeout = setTimeout(() => finish(new Error("SMTP response timed out")), 12000);
    const cleanup = () => {
      clearTimeout(timeout);
      socket.off("data", onData);
      socket.off("error", onError);
      socket.off("close", onClose);
    };
    const finish = (error, response) => {
      cleanup();
      error ? reject(error) : resolve(response);
    };
    const onError = (error) => finish(error);
    const onClose = () => finish(new Error("SMTP connection closed"));
    const onData = (chunk) => {
      buffer += chunk.toString("utf8");
      const lines = buffer.split("\r\n");
      const complete = lines.filter(Boolean);
      const last = complete.at(-1) || "";
      if (/^\d{3} /.test(last)) finish(null, { code: Number(last.slice(0, 3)), text: buffer });
    };
    socket.on("data", onData);
    socket.once("error", onError);
    socket.once("close", onClose);
  });
}

async function expect(socket, allowed) {
  const response = await readResponse(socket);
  if (!allowed.includes(response.code)) {
    throw new Error(`SMTP rejected a command with status ${response.code}`);
  }
  return response;
}

function cleanHeader(value) {
  return String(value || "").replace(/[\r\n]+/g, " ").trim();
}

export async function sendApplicationNotification(application) {
  const username = process.env.SMTP_USER || "theghostcompany.pvt.ltd@gmail.com";
  const password = (process.env.SMTP_APP_PASSWORD || "").replace(/\s/g, "");
  const recipient = process.env.APPLICATION_NOTIFY_TO || "debrajdutta200@gmail.com";
  if (!username || !password) {
    throw new Error("SMTP credentials are not configured");
  }

  const socket = tls.connect({ host: "smtp.gmail.com", port: 465, servername: "smtp.gmail.com" });
  try {
    await new Promise((resolve, reject) => {
      socket.once("secureConnect", resolve);
      socket.once("error", reject);
      socket.setTimeout(15000, () => reject(new Error("SMTP connection timed out")));
    });
    await expect(socket, [220]);
    socket.write("EHLO ghost-group-world\r\n");
    await expect(socket, [250]);
    socket.write("AUTH LOGIN\r\n");
    await expect(socket, [334]);
    socket.write(Buffer.from(username).toString("base64") + "\r\n");
    await expect(socket, [334]);
    socket.write(Buffer.from(password).toString("base64") + "\r\n");
    await expect(socket, [235]);
    socket.write(`MAIL FROM:<${cleanHeader(username)}>\r\n`);
    await expect(socket, [250]);
    socket.write(`RCPT TO:<${cleanHeader(recipient)}>\r\n`);
    await expect(socket, [250, 251]);
    socket.write("DATA\r\n");
    await expect(socket, [354]);

    const subject = `New career application — ${cleanHeader(application.role)}`;
    const lines = [
      `New application received for The Ghost Group Of Companies`,
      "",
      `Applicant: ${cleanHeader(application.name)}`,
      `Email: ${cleanHeader(application.email)}`,
      `Phone: ${cleanHeader(application.phone) || "Not provided"}`,
      `Role: ${cleanHeader(application.role)}`,
      `Portfolio: ${cleanHeader(application.portfolio_url) || "Not provided"}`,
      "",
      "Cover note:",
      String(application.cover_note || "").replace(/\r?\n/g, "\r\n"),
      "",
      "This notification is private and intended for the authorised company administrator.",
    ];
    const body = [
      `From: The Ghost Group Website <${cleanHeader(username)}>`,
      `To: ${cleanHeader(recipient)}`,
      `Reply-To: ${cleanHeader(application.email)}`,
      `Subject: ${subject}`,
      "MIME-Version: 1.0",
      "Content-Type: text/plain; charset=UTF-8",
      "Content-Transfer-Encoding: 8bit",
      "",
      lines.join("\r\n").replace(/^\./gm, ".."),
      ".",
      "",
    ].join("\r\n");
    socket.write(body);
    await expect(socket, [250]);
    socket.write("QUIT\r\n");
    await expect(socket, [221]);
  } finally {
    socket.end();
  }
}
