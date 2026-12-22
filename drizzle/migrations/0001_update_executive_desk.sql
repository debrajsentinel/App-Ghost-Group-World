-- Keep the live Executive Desk settings aligned with the approved corporate contact details.
-- CEO profile contact details remain separate and are intentionally unchanged.
update public.settings
set
  contact_email = 'theghostcompany.pvt.ltd@gmail.com',
  contact_phone = '+91 8536943389',
  address = 'The Ghost Group Headquarters · Singapore · London · Dubai'
where id = 1;
