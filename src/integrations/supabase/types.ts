export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.18"
  }
  public: {
    Tables: {
      admin_emails: {
        Row: {
          created_at: string
          email: string
          id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
        }
        Relationships: []
      }
      bookings: {
        Row: {
          boat_number: number
          booking_date: string
          created_at: string
          duration_minutes: number
          guest_name: string
          guest_phone: string
          guests_count: number
          id: string
          notes: string | null
          package_name: string
          source: string
          start_time: string
          status: string
        }
        ComputedFields: never
        Insert: {
          boat_number?: number
          booking_date: string
          created_at?: string
          duration_minutes: number
          guest_name: string
          guest_phone: string
          guests_count: number
          id: string
          notes?: string | null
          package_name: string
          source?: string
          start_time: string
          status?: string
        }
        Update: {
          boat_number?: number
          booking_date?: string
          created_at?: string
          duration_minutes?: number
          guest_name?: string
          guest_phone?: string
          guests_count?: number
          id?: string
          notes?: string | null
          package_name?: string
          source?: string
          start_time?: string
          status?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      booking_reservations: {
        Row: {
          boat_number: number | null
          booking_date: string | null
          booking_id: string | null
          created_at: string | null
          duration_minutes: number | null
          guest_name: string | null
          guest_phone: string | null
          guests_count: number | null
          notes: string | null
          package_name: string | null
          source: string | null
          start_time: string | null
          status: string | null
        }
        ComputedFields: never
        Insert: {
          boat_number?: number | null
          booking_date?: string | null
          booking_id?: string | null
          created_at?: string | null
          duration_minutes?: number | null
          guest_name?: string | null
          guest_phone?: string | null
          guests_count?: number | null
          notes?: string | null
          package_name?: string | null
          source?: string | null
          start_time?: string | null
          status?: string | null
        }
        Update: {
          boat_number?: number | null
          booking_date?: string | null
          booking_id?: string | null
          created_at?: string | null
          duration_minutes?: number | null
          guest_name?: string | null
          guest_phone?: string | null
          guests_count?: number | null
          notes?: string | null
          package_name?: string | null
          source?: string | null
          start_time?: string | null
          status?: string | null
        }
        Relationships: []
      }
      booking_slots: {
        Row: {
          boat_number: number | null
          booking_date: string | null
          duration_minutes: number | null
          source: string | null
          start_time: string | null
          status: string | null
        }
        ComputedFields: never
        Insert: {
          boat_number?: number | null
          booking_date?: string | null
          duration_minutes?: number | null
          source?: string | null
          start_time?: string | null
          status?: string | null
        }
        Update: {
          boat_number?: number | null
          booking_date?: string | null
          duration_minutes?: number | null
          source?: string | null
          start_time?: string | null
          status?: string | null
        }
        Relationships: []
      }
      booking_slots_legacy: {
        Row: {
          boat_number: number | null
          booking_date: string | null
          booking_id: string | null
          duration_minutes: number | null
          start_time: string | null
          status: string | null
        }
        ComputedFields: never
        Insert: {
          boat_number?: number | null
          booking_date?: string | null
          booking_id?: never
          duration_minutes?: number | null
          start_time?: string | null
          status?: string | null
        }
        Update: {
          boat_number?: number | null
          booking_date?: string | null
          booking_id?: never
          duration_minutes?: number | null
          start_time?: string | null
          status?: string | null
        }
        Relationships: []
      }
    }
    Functions: {
      check_booking_status: {
        Args: { _phone: string; _utr: string }
        Returns: {
          booking_date: string
          booking_id: string
          package_name: string
          start_time: string
          status: string
        }[]
      }
      is_admin: { Args: Record<PropertyKey, never>; Returns: boolean }
    }
    Enums: {
      app_role: "admin"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin"],
    },
  },
} as const
