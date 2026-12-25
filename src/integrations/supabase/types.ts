export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "17.1";
  };
  public: {
    Tables: {
      applications: {
        Row: {
          cover_note: string;
          created_at: string;
          email: string;
          id: string;
          job_id: string | null;
          name: string;
          phone: string;
          portfolio_url: string;
          role: string;
          status: string;
        };
        ComputedFields: never;
        Insert: {
          cover_note?: string;
          created_at?: string;
          email: string;
          id?: string;
          job_id?: string | null;
          name: string;
          phone?: string;
          portfolio_url?: string;
          role?: string;
          status?: string;
        };
        Update: {
          cover_note?: string;
          created_at?: string;
          email?: string;
          id?: string;
          job_id?: string | null;
          name?: string;
          phone?: string;
          portfolio_url?: string;
          role?: string;
          status?: string;
        };
        Relationships: [
          {
            foreignKeyName: "applications_job_id_fkey";
            columns: ["job_id"];
            isOneToOne: false;
            referencedRelation: "jobs";
            referencedColumns: ["id"];
          },
        ];
      };
      articles: {
        Row: {
          author: string;
          body: string;
          category: string;
          cover_url: string | null;
          created_at: string;
          excerpt: string;
          id: string;
          published: boolean;
          published_at: string;
          reading_minutes: number;
          slug: string;
          tags: string[];
          title: string;
        };
        ComputedFields: never;
        Insert: {
          author?: string;
          body?: string;
          category?: string;
          cover_url?: string | null;
          created_at?: string;
          excerpt?: string;
          id?: string;
          published?: boolean;
          published_at?: string;
          reading_minutes?: number;
          slug: string;
          tags?: string[];
          title: string;
        };
        Update: {
          author?: string;
          body?: string;
          category?: string;
          cover_url?: string | null;
          created_at?: string;
          excerpt?: string;
          id?: string;
          published?: boolean;
          published_at?: string;
          reading_minutes?: number;
          slug?: string;
          tags?: string[];
          title?: string;
        };
        Relationships: [];
      };
      career_interests: {
        Row: {
          id: string;
          name: string;
          email: string;
          phone: string | null;
          career_path: string;
          portfolio_url: string | null;
          cover_note: string;
          status: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          email: string;
          phone?: string | null;
          career_path: string;
          portfolio_url?: string | null;
          cover_note: string;
          status?: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          email?: string;
          phone?: string | null;
          career_path?: string;
          portfolio_url?: string | null;
          cover_note?: string;
          status?: string;
          created_at?: string;
        };
        Relationships: [];
      };
      career_role_catalog: {
        Row: {
          id: string;
          role_title: string;
          department: string;
          wing: string;
          seniority_level: string;
          location: string;
          employment_type: string;
          salary_min_inr: number;
          salary_max_inr: number;
          salary_basis: string;
          record_type: string;
          publication_status: string;
          is_actual_vacancy: boolean;
          description: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          role_title: string;
          department: string;
          wing: string;
          seniority_level: string;
          location?: string;
          employment_type?: string;
          salary_min_inr: number;
          salary_max_inr: number;
          salary_basis?: string;
          record_type?: string;
          publication_status?: string;
          is_actual_vacancy?: boolean;
          description: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          role_title?: string;
          department?: string;
          wing?: string;
          seniority_level?: string;
          location?: string;
          employment_type?: string;
          salary_min_inr?: number;
          salary_max_inr?: number;
          salary_basis?: string;
          record_type?: string;
          publication_status?: string;
          is_actual_vacancy?: boolean;
          description?: string;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      global_recruitment_markets: {
        Row: {
          id: string;
          market_name: string;
          country_name: string;
          currency_code: string;
          approved_positions_min: number;
          approved_levels: string[];
          approval_status: string;
          publication_status: string;
          approval_document_name: string;
          approval_date: string;
          authorized_by: string;
          salary_data_status: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          market_name: string;
          country_name: string;
          currency_code: string;
          approved_positions_min?: number;
          approved_levels?: string[];
          approval_status?: string;
          publication_status?: string;
          approval_document_name?: string;
          approval_date?: string;
          authorized_by?: string;
          salary_data_status?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          market_name?: string;
          country_name?: string;
          currency_code?: string;
          approved_positions_min?: number;
          approved_levels?: string[];
          approval_status?: string;
          publication_status?: string;
          approval_document_name?: string;
          approval_date?: string;
          authorized_by?: string;
          salary_data_status?: string;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      divisions: {
        Row: {
          category: string;
          cover_url: string | null;
          created_at: string;
          description: string;
          featured: boolean;
          id: string;
          metrics: NonNullable<Json>;
          name: string;
          sort_order: number;
          summary: string;
        };
        ComputedFields: never;
        Insert: {
          category: string;
          cover_url?: string | null;
          created_at?: string;
          description?: string;
          featured?: boolean;
          id?: string;
          metrics?: NonNullable<Json>;
          name: string;
          sort_order?: number;
          summary?: string;
        };
        Update: {
          category?: string;
          cover_url?: string | null;
          created_at?: string;
          description?: string;
          featured?: boolean;
          id?: string;
          metrics?: NonNullable<Json>;
          name?: string;
          sort_order?: number;
          summary?: string;
        };
        Relationships: [];
      };
      inquiries: {
        Row: {
          company: string;
          created_at: string;
          email: string;
          id: string;
          message: string;
          name: string;
          subject: string;
        };
        ComputedFields: never;
        Insert: {
          company?: string;
          created_at?: string;
          email: string;
          id?: string;
          message: string;
          name: string;
          subject?: string;
        };
        Update: {
          company?: string;
          created_at?: string;
          email?: string;
          id?: string;
          message?: string;
          name?: string;
          subject?: string;
        };
        Relationships: [];
      };
      jobs: {
        Row: {
          created_at: string;
          department: string;
          description: string;
          id: string;
          is_open: boolean;
          level: string;
          location: string;
          location_type: string;
          role_type: string;
          title: string;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          department: string;
          description?: string;
          id?: string;
          is_open?: boolean;
          level: string;
          location?: string;
          location_type: string;
          role_type: string;
          title: string;
        };
        Update: {
          created_at?: string;
          department?: string;
          description?: string;
          id?: string;
          is_open?: boolean;
          level?: string;
          location?: string;
          location_type?: string;
          role_type?: string;
          title?: string;
        };
        Relationships: [];
      };
      leaders: {
        Row: {
          bio: string;
          created_at: string;
          email: string | null;
          id: string;
          is_board: boolean;
          is_ceo: boolean;
          name: string;
          nationality: string | null;
          phone: string | null;
          photo_url: string | null;
          sort_order: number;
          title: string;
        };
        ComputedFields: never;
        Insert: {
          bio?: string;
          created_at?: string;
          email?: string | null;
          id?: string;
          is_board?: boolean;
          is_ceo?: boolean;
          name: string;
          nationality?: string | null;
          phone?: string | null;
          photo_url?: string | null;
          sort_order?: number;
          title: string;
        };
        Update: {
          bio?: string;
          created_at?: string;
          email?: string | null;
          id?: string;
          is_board?: boolean;
          is_ceo?: boolean;
          name?: string;
          nationality?: string | null;
          phone?: string | null;
          photo_url?: string | null;
          sort_order?: number;
          title?: string;
        };
        Relationships: [];
      };
      projects: {
        Row: {
          cover_url: string | null;
          created_at: string;
          featured: boolean;
          id: string;
          metrics: NonNullable<Json>;
          name: string;
          sector: string;
          sort_order: number;
          summary: string;
          tagline: string;
          tags: string[];
        };
        ComputedFields: never;
        Insert: {
          cover_url?: string | null;
          created_at?: string;
          featured?: boolean;
          id?: string;
          metrics?: NonNullable<Json>;
          name: string;
          sector?: string;
          sort_order?: number;
          summary?: string;
          tagline?: string;
          tags?: string[];
        };
        Update: {
          cover_url?: string | null;
          created_at?: string;
          featured?: boolean;
          id?: string;
          metrics?: NonNullable<Json>;
          name?: string;
          sector?: string;
          sort_order?: number;
          summary?: string;
          tagline?: string;
          tags?: string[];
        };
        Relationships: [];
      };
      settings: {
        Row: {
          address: string;
          contact_email: string;
          contact_phone: string;
          hero_headline: string;
          hero_subheadline: string;
          id: number;
          stats: NonNullable<Json>;
        };
        ComputedFields: never;
        Insert: {
          address?: string;
          contact_email: string;
          contact_phone: string;
          hero_headline: string;
          hero_subheadline: string;
          id?: number;
          stats?: NonNullable<Json>;
        };
        Update: {
          address?: string;
          contact_email?: string;
          contact_phone?: string;
          hero_headline?: string;
          hero_subheadline?: string;
          id?: number;
          stats?: NonNullable<Json>;
        };
        Relationships: [];
      };
      user_roles: {
        Row: {
          id: string;
          role: Database["public"]["Enums"]["app_role"];
          user_id: string;
        };
        ComputedFields: never;
        Insert: {
          id?: string;
          role: Database["public"]["Enums"]["app_role"];
          user_id: string;
        };
        Update: {
          id?: string;
          role?: Database["public"]["Enums"]["app_role"];
          user_id?: string;
        };
        Relationships: [];
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      admin_exists: { Args: Record<PropertyKey, never>; Returns: boolean };
      appoint_ceo: { Args: { _leader_id: string }; Returns: undefined };
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"];
          _user_id: string;
        };
        Returns: boolean;
      };
    };
    Enums: {
      app_role: "admin";
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">;

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">];

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R;
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] & DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R;
      }
      ? R
      : never
    : never;

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    keyof DefaultSchema["Tables"] | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I;
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I;
      }
      ? I
      : never
    : never;

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    keyof DefaultSchema["Tables"] | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U;
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U;
      }
      ? U
      : never
    : never;

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    keyof DefaultSchema["Enums"] | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never;

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    keyof DefaultSchema["CompositeTypes"] | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never;

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin"],
    },
  },
} as const;
