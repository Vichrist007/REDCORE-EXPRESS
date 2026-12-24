export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "17.2";
  };
  public: {
    Tables: {
      contact_messages: {
        Row: {
          created_at: string;
          email: string;
          full_name: string;
          id: string;
          message: string;
          phone: string;
          status: string;
          subject: string;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          email: string;
          full_name: string;
          id?: string;
          message: string;
          phone?: string;
          status?: string;
          subject: string;
        };
        Update: {
          created_at?: string;
          email?: string;
          full_name?: string;
          id?: string;
          message?: string;
          phone?: string;
          status?: string;
          subject?: string;
        };
        Relationships: [];
      };
      customers: {
        Row: {
          address: string;
          city: string;
          country: string;
          created_at: string;
          email: string;
          full_name: string;
          id: string;
          phone: string;
        };
        ComputedFields: never;
        Insert: {
          address?: string;
          city?: string;
          country?: string;
          created_at?: string;
          email: string;
          full_name: string;
          id?: string;
          phone?: string;
        };
        Update: {
          address?: string;
          city?: string;
          country?: string;
          created_at?: string;
          email?: string;
          full_name?: string;
          id?: string;
          phone?: string;
        };
        Relationships: [];
      };
      notifications: {
        Row: {
          created_at: string;
          id: string;
          shipment_id: string | null;
          status: string;
          type: string;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          id?: string;
          shipment_id?: string | null;
          status?: string;
          type: string;
        };
        Update: {
          created_at?: string;
          id?: string;
          shipment_id?: string | null;
          status?: string;
          type?: string;
        };
        Relationships: [
          {
            foreignKeyName: "notifications_shipment_id_fkey";
            columns: ["shipment_id"];
            isOneToOne: false;
            referencedRelation: "shipments";
            referencedColumns: ["id"];
          },
        ];
      };
      profiles: {
        Row: {
          avatar_url: string;
          created_at: string;
          display_name: string;
          id: string;
          language: string;
        };
        ComputedFields: never;
        Insert: {
          avatar_url?: string;
          created_at?: string;
          display_name?: string;
          id: string;
          language?: string;
        };
        Update: {
          avatar_url?: string;
          created_at?: string;
          display_name?: string;
          id?: string;
          language?: string;
        };
        Relationships: [];
      };
      quote_requests: {
        Row: {
          additional_information: string;
          category: string;
          created_at: string;
          description: string;
          desired_date: string | null;
          destination_city: string;
          destination_country: string;
          dimensions: string;
          email: string;
          full_name: string;
          id: string;
          method: string;
          origin_city: string;
          origin_country: string;
          phone: string;
          status: string;
          weight: number;
        };
        ComputedFields: never;
        Insert: {
          additional_information?: string;
          category: string;
          created_at?: string;
          description: string;
          desired_date?: string | null;
          destination_city: string;
          destination_country: string;
          dimensions?: string;
          email: string;
          full_name: string;
          id?: string;
          method: string;
          origin_city: string;
          origin_country: string;
          phone?: string;
          status?: string;
          weight?: number;
        };
        Update: {
          additional_information?: string;
          category?: string;
          created_at?: string;
          description?: string;
          desired_date?: string | null;
          destination_city?: string;
          destination_country?: string;
          dimensions?: string;
          email?: string;
          full_name?: string;
          id?: string;
          method?: string;
          origin_city?: string;
          origin_country?: string;
          phone?: string;
          status?: string;
          weight?: number;
        };
        Relationships: [];
      };
      shipments: {
        Row: {
          active: boolean;
          category: string;
          created_at: string;
          current_location: string;
          customer_id: string | null;
          description: string;
          destination_city: string;
          destination_country: string;
          dimensions: string;
          estimated_delivery: string | null;
          id: string;
          instructions: string;
          method: string;
          origin_city: string;
          origin_country: string;
          recipient_address: string;
          recipient_email: string;
          recipient_name: string;
          recipient_phone: string;
          sender_address: string;
          sender_email: string;
          sender_name: string;
          sender_phone: string;
          status: string;
          tracking_code: string;
          weight: number;
        };
        ComputedFields: never;
        Insert: {
          active?: boolean;
          category?: string;
          created_at?: string;
          current_location?: string;
          customer_id?: string | null;
          description?: string;
          destination_city: string;
          destination_country: string;
          dimensions?: string;
          estimated_delivery?: string | null;
          id?: string;
          instructions?: string;
          method?: string;
          origin_city: string;
          origin_country: string;
          recipient_address?: string;
          recipient_email?: string;
          recipient_name?: string;
          recipient_phone?: string;
          sender_address?: string;
          sender_email?: string;
          sender_name?: string;
          sender_phone?: string;
          status?: string;
          tracking_code: string;
          weight?: number;
        };
        Update: {
          active?: boolean;
          category?: string;
          created_at?: string;
          current_location?: string;
          customer_id?: string | null;
          description?: string;
          destination_city?: string;
          destination_country?: string;
          dimensions?: string;
          estimated_delivery?: string | null;
          id?: string;
          instructions?: string;
          method?: string;
          origin_city?: string;
          origin_country?: string;
          recipient_address?: string;
          recipient_email?: string;
          recipient_name?: string;
          recipient_phone?: string;
          sender_address?: string;
          sender_email?: string;
          sender_name?: string;
          sender_phone?: string;
          status?: string;
          tracking_code?: string;
          weight?: number;
        };
        Relationships: [
          {
            foreignKeyName: "shipments_customer_id_fkey";
            columns: ["customer_id"];
            isOneToOne: false;
            referencedRelation: "customers";
            referencedColumns: ["id"];
          },
        ];
      };
      tracking_codes: {
        Row: {
          active: boolean;
          code: string;
          created_at: string;
          id: string;
          shipment_id: string | null;
        };
        ComputedFields: never;
        Insert: {
          active?: boolean;
          code: string;
          created_at?: string;
          id?: string;
          shipment_id?: string | null;
        };
        Update: {
          active?: boolean;
          code?: string;
          created_at?: string;
          id?: string;
          shipment_id?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "tracking_codes_shipment_id_fkey";
            columns: ["shipment_id"];
            isOneToOne: true;
            referencedRelation: "shipments";
            referencedColumns: ["id"];
          },
        ];
      };
      tracking_history: {
        Row: {
          created_at: string;
          description: string;
          id: string;
          location: string;
          shipment_id: string;
          status: string;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          description?: string;
          id?: string;
          location?: string;
          shipment_id: string;
          status: string;
        };
        Update: {
          created_at?: string;
          description?: string;
          id?: string;
          location?: string;
          shipment_id?: string;
          status?: string;
        };
        Relationships: [
          {
            foreignKeyName: "tracking_history_shipment_id_fkey";
            columns: ["shipment_id"];
            isOneToOne: false;
            referencedRelation: "shipments";
            referencedColumns: ["id"];
          },
        ];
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
      website_settings: {
        Row: {
          address: string;
          cookies: string;
          coverage: string[];
          email: string;
          hours: string;
          id: string;
          phone: string;
          privacy: string;
          terms: string;
        };
        ComputedFields: never;
        Insert: {
          address?: string;
          cookies?: string;
          coverage?: string[];
          email?: string;
          hours?: string;
          id?: string;
          phone?: string;
          privacy?: string;
          terms?: string;
        };
        Update: {
          address?: string;
          cookies?: string;
          coverage?: string[];
          email?: string;
          hours?: string;
          id?: string;
          phone?: string;
          privacy?: string;
          terms?: string;
        };
        Relationships: [];
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      add_tracking_event: {
        Args: {
          event_date: string;
          event_description: string;
          new_location: string;
          new_status: string;
          shipment: string;
        };
        Returns: undefined;
      };
      dashboard_stats: { Args: Record<PropertyKey, never>; Returns: Json };
      generate_tracking_code: {
        Args: Record<PropertyKey, never>;
        Returns: string;
      };
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"];
          _user_id: string;
        };
        Returns: boolean;
      };
      save_shipment: {
        Args: { payload: Json; shipment_id?: string };
        Returns: string;
      };
      track_shipment: { Args: { code_input: string }; Returns: Json };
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
