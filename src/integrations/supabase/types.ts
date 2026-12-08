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
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      conversion_events: {
        Row: {
          created_at: string
          detail: string | null
          event: string
          id: string
          source: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          detail?: string | null
          event: string
          id?: string
          source?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string
          detail?: string | null
          event?: string
          id?: string
          source?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      credit_ledger: {
        Row: {
          created_at: string
          delta: number
          expires_at: string | null
          id: string
          reason: string
          survey_id: string | null
          user_id: string
          wallet: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          delta: number
          expires_at?: string | null
          id?: string
          reason: string
          survey_id?: string | null
          user_id: string
          wallet: string
        }
        Update: {
          created_at?: string
          delta?: number
          expires_at?: string | null
          id?: string
          reason?: string
          survey_id?: string | null
          user_id?: string
          wallet?: string
        }
        Relationships: []
      }
      credit_topup_requests: {
        Row: {
          amount: number
          created_at: string
          decided_at: string | null
          decided_by: string | null
          decision_note: string | null
          id: string
          reason: string
          school_domain: string
          status: string
          student_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string
          decided_at?: string | null
          decided_by?: string | null
          decision_note?: string | null
          id?: string
          reason: string
          school_domain: string
          status?: string
          student_id: string
        }
        Update: {
          amount?: number
          created_at?: string
          decided_at?: string | null
          decided_by?: string | null
          decision_note?: string | null
          id?: string
          reason?: string
          school_domain?: string
          status?: string
          student_id?: string
        }
        Relationships: []
      }
      cron_config: {
        Row: {
          key: string
          value: string
        }
        ComputedFields: never
        Insert: {
          key: string
          value: string
        }
        Update: {
          key?: string
          value?: string
        }
        Relationships: []
      }
      disposable_domains: {
        Row: {
          created_at: string
          domain: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          domain: string
        }
        Update: {
          created_at?: string
          domain?: string
        }
        Relationships: []
      }
      donations: {
        Row: {
          amount_ghs_pesewas: number
          created_at: string
          donor_email: string
          donor_name: string
          frequency: string
          id: string
          message: string | null
          paid_at: string | null
          paystack_reference: string
          raw: Json | null
          receipt_number: string | null
          receipt_sent_at: string | null
          status: string
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          amount_ghs_pesewas: number
          created_at?: string
          donor_email: string
          donor_name?: string
          frequency?: string
          id?: string
          message?: string | null
          paid_at?: string | null
          paystack_reference: string
          raw?: Json | null
          receipt_number?: string | null
          receipt_sent_at?: string | null
          status?: string
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          amount_ghs_pesewas?: number
          created_at?: string
          donor_email?: string
          donor_name?: string
          frequency?: string
          id?: string
          message?: string | null
          paid_at?: string | null
          paystack_reference?: string
          raw?: Json | null
          receipt_number?: string | null
          receipt_sent_at?: string | null
          status?: string
          updated_at?: string
          user_id?: string | null
        }
        Relationships: []
      }
      earning_caps: {
        Row: {
          day_bucket: string
          day_count: number
          updated_at: string
          user_id: string
          week_bucket: string
          week_count: number
        }
        ComputedFields: never
        Insert: {
          day_bucket?: string
          day_count?: number
          updated_at?: string
          user_id: string
          week_bucket?: string
          week_count?: number
        }
        Update: {
          day_bucket?: string
          day_count?: number
          updated_at?: string
          user_id?: string
          week_bucket?: string
          week_count?: number
        }
        Relationships: []
      }
      email_send_log: {
        Row: {
          created_at: string
          error_message: string | null
          id: string
          message_id: string | null
          metadata: Json | null
          recipient_email: string
          status: string
          template_name: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          error_message?: string | null
          id?: string
          message_id?: string | null
          metadata?: Json | null
          recipient_email: string
          status: string
          template_name: string
        }
        Update: {
          created_at?: string
          error_message?: string | null
          id?: string
          message_id?: string | null
          metadata?: Json | null
          recipient_email?: string
          status?: string
          template_name?: string
        }
        Relationships: []
      }
      email_send_state: {
        Row: {
          auth_email_ttl_minutes: number
          batch_size: number
          id: number
          retry_after_until: string | null
          send_delay_ms: number
          transactional_email_ttl_minutes: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          auth_email_ttl_minutes?: number
          batch_size?: number
          id?: number
          retry_after_until?: string | null
          send_delay_ms?: number
          transactional_email_ttl_minutes?: number
          updated_at?: string
        }
        Update: {
          auth_email_ttl_minutes?: number
          batch_size?: number
          id?: number
          retry_after_until?: string | null
          send_delay_ms?: number
          transactional_email_ttl_minutes?: number
          updated_at?: string
        }
        Relationships: []
      }
      email_unsubscribe_tokens: {
        Row: {
          created_at: string
          email: string
          id: string
          token: string
          used_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          token: string
          used_at?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          token?: string
          used_at?: string | null
        }
        Relationships: []
      }
      faculty_student_watchlist: {
        Row: {
          added_at: string
          faculty_user_id: string
          student_user_id: string
        }
        ComputedFields: never
        Insert: {
          added_at?: string
          faculty_user_id: string
          student_user_id: string
        }
        Update: {
          added_at?: string
          faculty_user_id?: string
          student_user_id?: string
        }
        Relationships: []
      }
      interest_tags: {
        Row: {
          id: string
          label: string
        }
        ComputedFields: never
        Insert: {
          id: string
          label: string
        }
        Update: {
          id?: string
          label?: string
        }
        Relationships: []
      }
      leads: {
        Row: {
          contact_preference: string | null
          country: string | null
          created_at: string
          email: string
          full_name: string
          id: string
          kind: string
          message: string | null
          notes: string | null
          organization: string | null
          phone: string | null
          role_title: string | null
          sample_size: string | null
          status: string
          student_count: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          contact_preference?: string | null
          country?: string | null
          created_at?: string
          email: string
          full_name: string
          id?: string
          kind: string
          message?: string | null
          notes?: string | null
          organization?: string | null
          phone?: string | null
          role_title?: string | null
          sample_size?: string | null
          status?: string
          student_count?: string | null
          updated_at?: string
        }
        Update: {
          contact_preference?: string | null
          country?: string | null
          created_at?: string
          email?: string
          full_name?: string
          id?: string
          kind?: string
          message?: string | null
          notes?: string | null
          organization?: string | null
          phone?: string | null
          role_title?: string | null
          sample_size?: string | null
          status?: string
          student_count?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      lecturers: {
        Row: {
          created_at: string
          created_by: string | null
          department: string | null
          email: string | null
          full_name: string
          id: string
          title: string | null
          university_domain: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          department?: string | null
          email?: string | null
          full_name: string
          id?: string
          title?: string | null
          university_domain: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          department?: string | null
          email?: string | null
          full_name?: string
          id?: string
          title?: string | null
          university_domain?: string
          updated_at?: string
        }
        Relationships: []
      }
      partner_payouts: {
        Row: {
          id: string
          legacy: boolean
          milestone: number
          paid_at: string | null
          partner_id: string
          paying_at_payout: number | null
          recorded_by: string | null
          reward_note: string | null
          target_paying: number
        }
        ComputedFields: never
        Insert: {
          id?: string
          legacy?: boolean
          milestone: number
          paid_at?: string | null
          partner_id: string
          paying_at_payout?: number | null
          recorded_by?: string | null
          reward_note?: string | null
          target_paying: number
        }
        Update: {
          id?: string
          legacy?: boolean
          milestone?: number
          paid_at?: string | null
          partner_id?: string
          paying_at_payout?: number | null
          recorded_by?: string | null
          reward_note?: string | null
          target_paying?: number
        }
        Relationships: [
          {
            foreignKeyName: "partner_payouts_partner_id_fkey"
            columns: ["partner_id"]
            isOneToOne: false
            referencedRelation: "partners"
            referencedColumns: ["id"]
          },
        ]
      }
      partner_referrals: {
        Row: {
          created_at: string
          partner_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          partner_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          partner_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "partner_referrals_partner_id_fkey"
            columns: ["partner_id"]
            isOneToOne: false
            referencedRelation: "partners"
            referencedColumns: ["id"]
          },
        ]
      }
      partners: {
        Row: {
          clicks: number
          contact: string | null
          created_at: string
          id: string
          is_active: boolean
          last_paid_at: string | null
          milestones_paid: number
          name: string
          partner_email: string
          reward_note: string | null
          slug: string
          target_paying: number
        }
        ComputedFields: never
        Insert: {
          clicks?: number
          contact?: string | null
          created_at?: string
          id?: string
          is_active?: boolean
          last_paid_at?: string | null
          milestones_paid?: number
          name: string
          partner_email: string
          reward_note?: string | null
          slug: string
          target_paying?: number
        }
        Update: {
          clicks?: number
          contact?: string | null
          created_at?: string
          id?: string
          is_active?: boolean
          last_paid_at?: string | null
          milestones_paid?: number
          name?: string
          partner_email?: string
          reward_note?: string | null
          slug?: string
          target_paying?: number
        }
        Relationships: []
      }
      payment_transactions: {
        Row: {
          amount_minor: number
          created_at: string
          credited_at: string | null
          credits: number
          currency: string
          failure_reason: string | null
          id: string
          pack_label: string | null
          provider: string
          provider_payload: NonNullable<Json>
          reference: string
          refunded_at: string | null
          refunded_credits: number
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount_minor: number
          created_at?: string
          credited_at?: string | null
          credits: number
          currency?: string
          failure_reason?: string | null
          id?: string
          pack_label?: string | null
          provider?: string
          provider_payload?: NonNullable<Json>
          reference: string
          refunded_at?: string | null
          refunded_credits?: number
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          amount_minor?: number
          created_at?: string
          credited_at?: string | null
          credits?: number
          currency?: string
          failure_reason?: string | null
          id?: string
          pack_label?: string | null
          provider?: string
          provider_payload?: NonNullable<Json>
          reference?: string
          refunded_at?: string | null
          refunded_credits?: number
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      paystack_purchases: {
        Row: {
          amount_ghs_kobo: number
          amount_usd: number
          bundle_id: string
          created_at: string
          credited_at: string | null
          credits: number
          id: string
          raw: Json | null
          reference: string
          status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount_ghs_kobo: number
          amount_usd: number
          bundle_id: string
          created_at?: string
          credited_at?: string | null
          credits: number
          id?: string
          raw?: Json | null
          reference: string
          status?: string
          user_id: string
        }
        Update: {
          amount_ghs_kobo?: number
          amount_usd?: number
          bundle_id?: string
          created_at?: string
          credited_at?: string | null
          credits?: number
          id?: string
          raw?: Json | null
          reference?: string
          status?: string
          user_id?: string
        }
        Relationships: []
      }
      poll_responses: {
        Row: {
          answer: string
          created_at: string
          id: string
          poll_id: string
          respondent_id: string
        }
        ComputedFields: never
        Insert: {
          answer: string
          created_at?: string
          id?: string
          poll_id: string
          respondent_id: string
        }
        Update: {
          answer?: string
          created_at?: string
          id?: string
          poll_id?: string
          respondent_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "poll_responses_poll_id_fkey"
            columns: ["poll_id"]
            isOneToOne: false
            referencedRelation: "polls"
            referencedColumns: ["id"]
          },
        ]
      }
      polls: {
        Row: {
          created_at: string
          creator_id: string
          expires_at: string
          id: string
          is_active: boolean
          options: string[]
          question: string
          type: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          creator_id: string
          expires_at?: string
          id?: string
          is_active?: boolean
          options?: string[]
          question: string
          type: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          creator_id?: string
          expires_at?: string
          id?: string
          is_active?: boolean
          options?: string[]
          question?: string
          type?: string
          updated_at?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          age_range: string | null
          country: string | null
          created_at: string
          demographics_updated_at: string | null
          department: string
          earned_credits: number
          email_hash: string | null
          flag_reason: string | null
          full_name: string
          graduation_date: string | null
          id: string
          index_number: string | null
          interests: string[]
          interests_raw: string[]
          is_flagged: boolean
          paid_credits: number
          referral_code: string | null
          university_domain: string
          university_name: string
          university_pick_limit: number
          user_type: string
          year: string
        }
        ComputedFields: never
        Insert: {
          age_range?: string | null
          country?: string | null
          created_at?: string
          demographics_updated_at?: string | null
          department?: string
          earned_credits?: number
          email_hash?: string | null
          flag_reason?: string | null
          full_name?: string
          graduation_date?: string | null
          id: string
          index_number?: string | null
          interests?: string[]
          interests_raw?: string[]
          is_flagged?: boolean
          paid_credits?: number
          referral_code?: string | null
          university_domain?: string
          university_name?: string
          university_pick_limit?: number
          user_type?: string
          year?: string
        }
        Update: {
          age_range?: string | null
          country?: string | null
          created_at?: string
          demographics_updated_at?: string | null
          department?: string
          earned_credits?: number
          email_hash?: string | null
          flag_reason?: string | null
          full_name?: string
          graduation_date?: string | null
          id?: string
          index_number?: string | null
          interests?: string[]
          interests_raw?: string[]
          is_flagged?: boolean
          paid_credits?: number
          referral_code?: string | null
          university_domain?: string
          university_name?: string
          university_pick_limit?: number
          user_type?: string
          year?: string
        }
        Relationships: []
      }
      promo_codes: {
        Row: {
          bonus_credits: number
          code: string
          created_at: string
          created_by: string | null
          discount_percent: number
          expires_at: string | null
          id: string
          is_active: boolean
          max_uses: number | null
          note: string | null
          uses_count: number
        }
        ComputedFields: never
        Insert: {
          bonus_credits?: number
          code: string
          created_at?: string
          created_by?: string | null
          discount_percent?: number
          expires_at?: string | null
          id?: string
          is_active?: boolean
          max_uses?: number | null
          note?: string | null
          uses_count?: number
        }
        Update: {
          bonus_credits?: number
          code?: string
          created_at?: string
          created_by?: string | null
          discount_percent?: number
          expires_at?: string | null
          id?: string
          is_active?: boolean
          max_uses?: number | null
          note?: string | null
          uses_count?: number
        }
        Relationships: []
      }
      promo_redemptions: {
        Row: {
          code_id: string
          created_at: string
          credits_granted: number
          discount_percent: number
          id: string
          kind: string
          reference: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          code_id: string
          created_at?: string
          credits_granted?: number
          discount_percent?: number
          id?: string
          kind: string
          reference?: string | null
          user_id: string
        }
        Update: {
          code_id?: string
          created_at?: string
          credits_granted?: number
          discount_percent?: number
          id?: string
          kind?: string
          reference?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "promo_redemptions_code_id_fkey"
            columns: ["code_id"]
            isOneToOne: false
            referencedRelation: "promo_codes"
            referencedColumns: ["id"]
          },
        ]
      }
      push_subscriptions: {
        Row: {
          auth: string
          created_at: string
          endpoint: string
          id: string
          p256dh: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          auth: string
          created_at?: string
          endpoint: string
          id?: string
          p256dh: string
          user_id: string
        }
        Update: {
          auth?: string
          created_at?: string
          endpoint?: string
          id?: string
          p256dh?: string
          user_id?: string
        }
        Relationships: []
      }
      referrals: {
        Row: {
          created_at: string
          credits_awarded: number
          id: string
          referred_user_id: string
          referred_user_type: string
          referrer_id: string
          wallet: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          credits_awarded?: number
          id?: string
          referred_user_id: string
          referred_user_type: string
          referrer_id: string
          wallet: string
        }
        Update: {
          created_at?: string
          credits_awarded?: number
          id?: string
          referred_user_id?: string
          referred_user_type?: string
          referrer_id?: string
          wallet?: string
        }
        Relationships: []
      }
      research_boosts: {
        Row: {
          activated_at: string | null
          boost_tier: string
          created_at: string
          expires_at: string | null
          id: string
          paystack_reference: string
          price_ghs_pesewas: number
          raw: Json | null
          status: string
          survey_id: string | null
          target_responses: number
          targeting: NonNullable<Json>
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          activated_at?: string | null
          boost_tier: string
          created_at?: string
          expires_at?: string | null
          id?: string
          paystack_reference: string
          price_ghs_pesewas: number
          raw?: Json | null
          status?: string
          survey_id?: string | null
          target_responses: number
          targeting?: NonNullable<Json>
          updated_at?: string
          user_id: string
        }
        Update: {
          activated_at?: string | null
          boost_tier?: string
          created_at?: string
          expires_at?: string | null
          id?: string
          paystack_reference?: string
          price_ghs_pesewas?: number
          raw?: Json | null
          status?: string
          survey_id?: string | null
          target_responses?: number
          targeting?: NonNullable<Json>
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "research_boosts_survey_id_fkey"
            columns: ["survey_id"]
            isOneToOne: false
            referencedRelation: "surveys"
            referencedColumns: ["id"]
          },
        ]
      }
      review_flags: {
        Row: {
          created_at: string
          details: NonNullable<Json>
          id: string
          resolved: boolean
          type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          details?: NonNullable<Json>
          id?: string
          resolved?: boolean
          type: string
          user_id: string
        }
        Update: {
          created_at?: string
          details?: NonNullable<Json>
          id?: string
          resolved?: boolean
          type?: string
          user_id?: string
        }
        Relationships: []
      }
      school_invites: {
        Row: {
          accepted_at: string | null
          accepted_by: string | null
          created_at: string
          created_by: string | null
          email: string | null
          expires_at: string | null
          id: string
          revoked: boolean
          role: string
          school_domain: string
          token: string
        }
        ComputedFields: never
        Insert: {
          accepted_at?: string | null
          accepted_by?: string | null
          created_at?: string
          created_by?: string | null
          email?: string | null
          expires_at?: string | null
          id?: string
          revoked?: boolean
          role: string
          school_domain: string
          token: string
        }
        Update: {
          accepted_at?: string | null
          accepted_by?: string | null
          created_at?: string
          created_by?: string | null
          email?: string | null
          expires_at?: string | null
          id?: string
          revoked?: boolean
          role?: string
          school_domain?: string
          token?: string
        }
        Relationships: [
          {
            foreignKeyName: "school_invites_school_domain_fkey"
            columns: ["school_domain"]
            isOneToOne: false
            referencedRelation: "schools"
            referencedColumns: ["domain"]
          },
        ]
      }
      school_survey_tracking_grants: {
        Row: {
          created_at: string
          department: string | null
          granted_by: string
          id: string
          recipient_user_id: string
          revoked_at: string | null
          school_id: string
          scope: string
          survey_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          department?: string | null
          granted_by: string
          id?: string
          recipient_user_id: string
          revoked_at?: string | null
          school_id: string
          scope: string
          survey_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          department?: string | null
          granted_by?: string
          id?: string
          recipient_user_id?: string
          revoked_at?: string | null
          school_id?: string
          scope?: string
          survey_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "school_survey_tracking_grants_school_id_fkey"
            columns: ["school_id"]
            isOneToOne: false
            referencedRelation: "schools"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "school_survey_tracking_grants_survey_id_fkey"
            columns: ["survey_id"]
            isOneToOne: false
            referencedRelation: "surveys"
            referencedColumns: ["id"]
          },
        ]
      }
      schools: {
        Row: {
          admin_email: string | null
          admin_user_id: string | null
          created_at: string
          created_by: string | null
          domain: string
          id: string
          is_active: boolean
          join_slug: string
          name: string
          subscription_status: string
          updated_at: string
          valid_until: string | null
        }
        ComputedFields: never
        Insert: {
          admin_email?: string | null
          admin_user_id?: string | null
          created_at?: string
          created_by?: string | null
          domain: string
          id?: string
          is_active?: boolean
          join_slug: string
          name: string
          subscription_status?: string
          updated_at?: string
          valid_until?: string | null
        }
        Update: {
          admin_email?: string | null
          admin_user_id?: string | null
          created_at?: string
          created_by?: string | null
          domain?: string
          id?: string
          is_active?: boolean
          join_slug?: string
          name?: string
          subscription_status?: string
          updated_at?: string
          valid_until?: string | null
        }
        Relationships: []
      }
      search_console_settings: {
        Row: {
          id: boolean
          site_url: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          id?: boolean
          site_url?: string | null
          updated_at?: string
        }
        Update: {
          id?: boolean
          site_url?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      search_console_snapshots: {
        Row: {
          id: boolean
          refreshed_at: string
          snapshot: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          id?: boolean
          refreshed_at?: string
          snapshot: NonNullable<Json>
        }
        Update: {
          id?: boolean
          refreshed_at?: string
          snapshot?: NonNullable<Json>
        }
        Relationships: []
      }
      social_links: {
        Row: {
          created_at: string
          id: string
          is_active: boolean
          label: string | null
          platform: string
          sort_order: number
          updated_at: string
          url: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_active?: boolean
          label?: string | null
          platform: string
          sort_order?: number
          updated_at?: string
          url: string
        }
        Update: {
          created_at?: string
          id?: string
          is_active?: boolean
          label?: string | null
          platform?: string
          sort_order?: number
          updated_at?: string
          url?: string
        }
        Relationships: []
      }
      suppressed_emails: {
        Row: {
          created_at: string
          email: string
          id: string
          metadata: Json | null
          reason: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          metadata?: Json | null
          reason: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          metadata?: Json | null
          reason?: string
        }
        Relationships: []
      }
      survey_access_invites: {
        Row: {
          accepted_at: string | null
          accepted_by: string | null
          created_at: string
          email: string
          expires_at: string
          id: string
          invited_by: string
          invited_by_admin: boolean
          status: string
          survey_id: string
          token: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          accepted_at?: string | null
          accepted_by?: string | null
          created_at?: string
          email: string
          expires_at?: string
          id?: string
          invited_by: string
          invited_by_admin?: boolean
          status?: string
          survey_id: string
          token?: string
          updated_at?: string
        }
        Update: {
          accepted_at?: string | null
          accepted_by?: string | null
          created_at?: string
          email?: string
          expires_at?: string
          id?: string
          invited_by?: string
          invited_by_admin?: boolean
          status?: string
          survey_id?: string
          token?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "survey_access_invites_survey_id_fkey"
            columns: ["survey_id"]
            isOneToOne: false
            referencedRelation: "surveys"
            referencedColumns: ["id"]
          },
        ]
      }
      survey_funnel_visits: {
        Row: {
          signup_at: string | null
          started_at: string
          submitted_at: string | null
          survey_id: string
          token_hash: string
        }
        ComputedFields: never
        Insert: {
          signup_at?: string | null
          started_at?: string
          submitted_at?: string | null
          survey_id: string
          token_hash: string
        }
        Update: {
          signup_at?: string | null
          started_at?: string
          submitted_at?: string | null
          survey_id?: string
          token_hash?: string
        }
        Relationships: [
          {
            foreignKeyName: "survey_funnel_visits_survey_id_fkey"
            columns: ["survey_id"]
            isOneToOne: false
            referencedRelation: "surveys"
            referencedColumns: ["id"]
          },
        ]
      }
      survey_invites: {
        Row: {
          created_at: string
          email: string
          id: string
          invited_by: string
          survey_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          invited_by: string
          survey_id: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          invited_by?: string
          survey_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "survey_invites_survey_id_fkey"
            columns: ["survey_id"]
            isOneToOne: false
            referencedRelation: "surveys"
            referencedColumns: ["id"]
          },
        ]
      }
      survey_report_views: {
        Row: {
          config: NonNullable<Json>
          created_at: string
          creator_id: string
          id: string
          name: string
          survey_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          config?: NonNullable<Json>
          created_at?: string
          creator_id: string
          id?: string
          name: string
          survey_id: string
          updated_at?: string
        }
        Update: {
          config?: NonNullable<Json>
          created_at?: string
          creator_id?: string
          id?: string
          name?: string
          survey_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "survey_report_views_survey_id_fkey"
            columns: ["survey_id"]
            isOneToOne: false
            referencedRelation: "surveys"
            referencedColumns: ["id"]
          },
        ]
      }
      survey_response_starts: {
        Row: {
          started_at: string
          survey_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          started_at?: string
          survey_id: string
          user_id: string
        }
        Update: {
          started_at?: string
          survey_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "survey_response_starts_survey_id_fkey"
            columns: ["survey_id"]
            isOneToOne: false
            referencedRelation: "surveys"
            referencedColumns: ["id"]
          },
        ]
      }
      survey_responses: {
        Row: {
          answers: NonNullable<Json>
          created_at: string
          duration_ms: number
          funnel_token: string | null
          id: string
          quality_score: number
          respondent_id: string
          survey_id: string
        }
        ComputedFields: never
        Insert: {
          answers?: NonNullable<Json>
          created_at?: string
          duration_ms?: number
          funnel_token?: string | null
          id?: string
          quality_score?: number
          respondent_id: string
          survey_id: string
        }
        Update: {
          answers?: NonNullable<Json>
          created_at?: string
          duration_ms?: number
          funnel_token?: string | null
          id?: string
          quality_score?: number
          respondent_id?: string
          survey_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "survey_responses_survey_id_fkey"
            columns: ["survey_id"]
            isOneToOne: false
            referencedRelation: "surveys"
            referencedColumns: ["id"]
          },
        ]
      }
      survey_reviews: {
        Row: {
          comment: string | null
          created_at: string
          creator_id: string
          decided_at: string | null
          expires_at: string
          id: string
          status: string
          supervisor_email: string
          supervisor_name: string | null
          survey_id: string
          token: string
        }
        ComputedFields: never
        Insert: {
          comment?: string | null
          created_at?: string
          creator_id: string
          decided_at?: string | null
          expires_at?: string
          id?: string
          status?: string
          supervisor_email: string
          supervisor_name?: string | null
          survey_id: string
          token?: string
        }
        Update: {
          comment?: string | null
          created_at?: string
          creator_id?: string
          decided_at?: string | null
          expires_at?: string
          id?: string
          status?: string
          supervisor_email?: string
          supervisor_name?: string | null
          survey_id?: string
          token?: string
        }
        Relationships: [
          {
            foreignKeyName: "survey_reviews_survey_id_fkey"
            columns: ["survey_id"]
            isOneToOne: false
            referencedRelation: "surveys"
            referencedColumns: ["id"]
          },
        ]
      }
      survey_share_tokens: {
        Row: {
          created_at: string
          creator_id: string
          expires_at: string | null
          id: string
          revoked: boolean
          survey_id: string
          token: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          creator_id: string
          expires_at?: string | null
          id?: string
          revoked?: boolean
          survey_id: string
          token: string
        }
        Update: {
          created_at?: string
          creator_id?: string
          expires_at?: string | null
          id?: string
          revoked?: boolean
          survey_id?: string
          token?: string
        }
        Relationships: [
          {
            foreignKeyName: "survey_share_tokens_survey_id_fkey"
            columns: ["survey_id"]
            isOneToOne: false
            referencedRelation: "surveys"
            referencedColumns: ["id"]
          },
        ]
      }
      survey_tracking_access: {
        Row: {
          created_at: string
          faculty_user_id: string
          granted_by: string | null
          id: string
          survey_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          faculty_user_id: string
          granted_by?: string | null
          id?: string
          survey_id: string
        }
        Update: {
          created_at?: string
          faculty_user_id?: string
          granted_by?: string | null
          id?: string
          survey_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "survey_tracking_access_survey_id_fkey"
            columns: ["survey_id"]
            isOneToOne: false
            referencedRelation: "surveys"
            referencedColumns: ["id"]
          },
        ]
      }
      survey_visualizations: {
        Row: {
          chart_type: string
          created_at: string
          id: string
          question_id: string
          survey_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          chart_type?: string
          created_at?: string
          id?: string
          question_id: string
          survey_id: string
          updated_at?: string
        }
        Update: {
          chart_type?: string
          created_at?: string
          id?: string
          question_id?: string
          survey_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "survey_visualizations_survey_id_fkey"
            columns: ["survey_id"]
            isOneToOne: false
            referencedRelation: "surveys"
            referencedColumns: ["id"]
          },
        ]
      }
      surveys: {
        Row: {
          allow_general_respondents: boolean
          allow_response_download: boolean
          boosted_until: string | null
          course_code: string | null
          created_at: string
          creator_id: string
          description: string
          expires_at: string
          id: string
          is_active: boolean
          is_evaluation: boolean
          lecturer_id: string | null
          min_response_seconds: number
          paid_cost: number
          push_notified_at: string | null
          questions: NonNullable<Json>
          required_criteria: string[]
          respondent_bonus: number
          response_count: number
          response_goal: number
          slug: string | null
          target_age_range: string | null
          target_country: string | null
          target_department: string | null
          target_interests: string[]
          target_universities: string[]
          target_year: string | null
          tier: string
          title: string
          university_domain: string
          visibility: string
        }
        ComputedFields: never
        Insert: {
          allow_general_respondents?: boolean
          allow_response_download?: boolean
          boosted_until?: string | null
          course_code?: string | null
          created_at?: string
          creator_id: string
          description?: string
          expires_at?: string
          id?: string
          is_active?: boolean
          is_evaluation?: boolean
          lecturer_id?: string | null
          min_response_seconds?: number
          paid_cost?: number
          push_notified_at?: string | null
          questions?: NonNullable<Json>
          required_criteria?: string[]
          respondent_bonus?: number
          response_count?: number
          response_goal?: number
          slug?: string | null
          target_age_range?: string | null
          target_country?: string | null
          target_department?: string | null
          target_interests?: string[]
          target_universities?: string[]
          target_year?: string | null
          tier?: string
          title: string
          university_domain: string
          visibility?: string
        }
        Update: {
          allow_general_respondents?: boolean
          allow_response_download?: boolean
          boosted_until?: string | null
          course_code?: string | null
          created_at?: string
          creator_id?: string
          description?: string
          expires_at?: string
          id?: string
          is_active?: boolean
          is_evaluation?: boolean
          lecturer_id?: string | null
          min_response_seconds?: number
          paid_cost?: number
          push_notified_at?: string | null
          questions?: NonNullable<Json>
          required_criteria?: string[]
          respondent_bonus?: number
          response_count?: number
          response_goal?: number
          slug?: string | null
          target_age_range?: string | null
          target_country?: string | null
          target_department?: string | null
          target_interests?: string[]
          target_universities?: string[]
          target_year?: string | null
          tier?: string
          title?: string
          university_domain?: string
          visibility?: string
        }
        Relationships: [
          {
            foreignKeyName: "surveys_lecturer_id_fkey"
            columns: ["lecturer_id"]
            isOneToOne: false
            referencedRelation: "lecturers"
            referencedColumns: ["id"]
          },
        ]
      }
      universities: {
        Row: {
          country: string
          created_at: string
          domain: string
          id: string
          name: string
        }
        ComputedFields: never
        Insert: {
          country: string
          created_at?: string
          domain: string
          id?: string
          name: string
        }
        Update: {
          country?: string
          created_at?: string
          domain?: string
          id?: string
          name?: string
        }
        Relationships: []
      }
      university_slot_purchases: {
        Row: {
          created_at: string
          granted_at: string | null
          id: string
          paystack_reference: string
          price_ghs_pesewas: number
          raw: Json | null
          slots: number
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          granted_at?: string | null
          id?: string
          paystack_reference: string
          price_ghs_pesewas: number
          raw?: Json | null
          slots?: number
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          granted_at?: string | null
          id?: string
          paystack_reference?: string
          price_ghs_pesewas?: number
          raw?: Json | null
          slots?: number
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      campus_directory: {
        Row: {
          age_range: string | null
          country: string | null
          created_at: string | null
          department: string | null
          full_name: string | null
          id: string | null
          university_domain: string | null
          university_name: string | null
          user_type: string | null
          year: string | null
        }
        ComputedFields: never
        Insert: {
          age_range?: string | null
          country?: string | null
          created_at?: string | null
          department?: string | null
          full_name?: string | null
          id?: string | null
          university_domain?: string | null
          university_name?: string | null
          user_type?: string | null
          year?: string | null
        }
        Update: {
          age_range?: string | null
          country?: string | null
          created_at?: string | null
          department?: string | null
          full_name?: string | null
          id?: string | null
          university_domain?: string | null
          university_name?: string | null
          user_type?: string | null
          year?: string | null
        }
        Relationships: []
      }
    }
    Functions: {
      _promo_check: {
        Args: { _code: string; _user: string }
        Returns: {
          bonus_credits: number
          code: string
          created_at: string
          created_by: string | null
          discount_percent: number
          expires_at: string | null
          id: string
          is_active: boolean
          max_uses: number | null
          note: string | null
          uses_count: number
        }
        SetofOptions: {
          from: "*"
          to: "promo_codes"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      accept_school_invite: { Args: { _token: string }; Returns: Json }
      activate_research_boost: {
        Args: { _raw?: Json; _reference: string }
        Returns: Json
      }
      admin_add_disposable_domain: {
        Args: { _domain: string }
        Returns: boolean
      }
      admin_create_school_invite: {
        Args: {
          _domain: string
          _email?: string
          _expires_days?: number
          _role: string
        }
        Returns: {
          expires_at: string
          id: string
          token: string
        }[]
      }
      admin_dashboard_metrics: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      admin_delete_survey: { Args: { _survey_id: string }; Returns: boolean }
      admin_exists: { Args: Record<PropertyKey, never>; Returns: boolean }
      admin_grant_admin_by_email: { Args: { _email: string }; Returns: string }
      admin_grant_credits: {
        Args: { _amount: number; _reason?: string; _target_user_id: string }
        Returns: Json
      }
      admin_list_disposable_domains: {
        Args: Record<PropertyKey, never>
        Returns: {
          created_at: string
          domain: string
        }[]
      }
      admin_list_open_flags: {
        Args: Record<PropertyKey, never>
        Returns: {
          created_at: string
          details: NonNullable<Json>
          id: string
          resolved: boolean
          type: string
          user_id: string
        }[]
        SetofOptions: {
          from: "*"
          to: "review_flags"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      admin_list_research_boosts: {
        Args: Record<PropertyKey, never>
        Returns: {
          activated_at: string
          boost_tier: string
          buyer_name: string
          created_at: string
          delivered: number
          expires_at: string
          id: string
          price_ghs_pesewas: number
          status: string
          survey_id: string
          survey_title: string
          target_responses: number
          targeting: Json
          user_id: string
        }[]
      }
      admin_list_school_invites: {
        Args: { _domain: string }
        Returns: {
          accepted_at: string
          created_at: string
          email: string
          expires_at: string
          id: string
          revoked: boolean
          role: string
          token: string
        }[]
      }
      admin_list_school_subscriptions: {
        Args: Record<PropertyKey, never>
        Returns: {
          admin_email: string
          domain: string
          name: string
          subscription_status: string
          valid_until: string
        }[]
      }
      admin_list_schools: {
        Args: Record<PropertyKey, never>
        Returns: {
          created_at: string
          domain: string
          id: string
          is_active: boolean
          name: string
          open_invites: number
        }[]
      }
      admin_list_surveys: {
        Args: Record<PropertyKey, never>
        Returns: {
          allow_general_respondents: boolean
          created_at: string
          creator_id: string
          creator_name: string
          expires_at: string
          id: string
          is_active: boolean
          response_count: number
          response_goal: number
          target_department: string
          target_year: string
          tier: string
          title: string
          tracking_grants: number
          university_domain: string
        }[]
      }
      admin_list_users: {
        Args: { _search?: string }
        Returns: {
          created_at: string
          earned_credits: number
          flag_reason: string
          full_name: string
          id: string
          is_flagged: boolean
          paid_credits: number
          roles: Database["public"]["Enums"]["app_role"][]
          university_domain: string
          university_name: string
          user_type: string
        }[]
      }
      admin_platform_analytics:
        | { Args: { _days?: number }; Returns: Json }
        | { Args: { _days: number; _owner_email: string }; Returns: Json }
      admin_remove_disposable_domain: {
        Args: { _domain: string }
        Returns: boolean
      }
      admin_resolve_flag: { Args: { _id: string }; Returns: boolean }
      admin_revoke_school_invite: { Args: { _id: string }; Returns: boolean }
      admin_set_school_active: {
        Args: { _active: boolean; _domain: string }
        Returns: boolean
      }
      admin_set_school_subscription: {
        Args: {
          _admin_email: string
          _domain: string
          _status: string
          _valid_until: string
        }
        Returns: undefined
      }
      admin_set_survey_active: {
        Args: { _active: boolean; _survey_id: string }
        Returns: boolean
      }
      admin_set_user_flag: {
        Args: { _flagged: boolean; _reason?: string; _target_user_id: string }
        Returns: boolean
      }
      admin_set_user_role: {
        Args: {
          _grant: boolean
          _role: Database["public"]["Enums"]["app_role"]
          _target_user_id: string
        }
        Returns: boolean
      }
      admin_set_user_university: {
        Args: { _target_user_id: string; _university_name: string }
        Returns: boolean
      }
      admin_upsert_school: {
        Args: { _domain: string; _name: string }
        Returns: string
      }
      begin_survey_response: { Args: { _survey_id: string }; Returns: string }
      bootstrap_first_admin: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      can_track_survey: {
        Args: { _survey_id: string; _user_id?: string }
        Returns: boolean
      }
      canonical_university_name: {
        Args: { _domain: string; _typed: string }
        Returns: string
      }
      check_survey_eligibility: {
        Args: { _email?: string; _survey_id: string }
        Returns: Json
      }
      claim_partner_referral: { Args: { _slug: string }; Returns: string }
      claim_referral: { Args: { _code: string }; Returns: Json }
      claim_school_admin: { Args: Record<PropertyKey, never>; Returns: number }
      conversion_summary: { Args: Record<PropertyKey, never>; Returns: Json }
      credit_paystack_purchase: {
        Args: { _raw: Json; _reference: string }
        Returns: undefined
      }
      current_age_range: { Args: Record<PropertyKey, never>; Returns: string }
      current_country: { Args: Record<PropertyKey, never>; Returns: string }
      current_department: { Args: Record<PropertyKey, never>; Returns: string }
      current_interests: { Args: Record<PropertyKey, never>; Returns: string[] }
      current_university_domain: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      current_user_matches_admin_email: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      current_year: { Args: Record<PropertyKey, never>; Returns: string }
      estimate_survey_reach: {
        Args: {
          _age_range?: string
          _allow_general: boolean
          _country?: string
          _department?: string
          _interests?: string[]
          _required?: string[]
          _universities?: string[]
          _year?: string
        }
        Returns: Json
      }
      expire_earned_credits: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      faculty_add_to_watchlist: {
        Args: { _student_user_id: string }
        Returns: boolean
      }
      faculty_get_student_detail: {
        Args: { _student_user_id: string }
        Returns: {
          created_at: string
          creator_name: string
          duration_ms: number
          expires_at: string
          is_active: boolean
          quality_score: number
          responded: boolean
          responded_at: string
          survey_id: string
          target_department: string
          target_year: string
          title: string
        }[]
      }
      faculty_list_watchlist: {
        Args: Record<PropertyKey, never>
        Returns: {
          added_at: string
          department: string
          full_name: string
          index_number: string
          last_activity: string
          student_id: string
          surveys_available: number
          surveys_pending: number
          surveys_responded: number
          year: string
        }[]
      }
      faculty_remove_from_watchlist: {
        Args: { _student_user_id: string }
        Returns: boolean
      }
      faculty_search_student_by_index: {
        Args: { _index_number: string }
        Returns: {
          already_on_watchlist: boolean
          department: string
          full_name: string
          index_number: string
          student_id: string
          year: string
        }[]
      }
      faculty_set_my_university: {
        Args: { _university_name: string }
        Returns: boolean
      }
      get_my_manager_scope: { Args: Record<PropertyKey, never>; Returns: Json }
      get_my_school_admin_overview: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      get_my_school_tracking_roster: {
        Args: { _survey_id: string }
        Returns: {
          department: string
          index_number: string
          response_status: string
        }[]
      }
      get_my_school_tracking_scope: {
        Args: { _survey_id: string }
        Returns: Json
      }
      get_poll_results: {
        Args: { _poll_id: string }
        Returns: {
          answer: string
          count: number
        }[]
      }
      get_school_invite: { Args: { _token: string }; Returns: Json }
      get_school_partnership: { Args: { _slug: string }; Returns: Json }
      get_shared_dashboard: { Args: { _token: string }; Returns: Json }
      get_survey_questions_for_tracker: {
        Args: { _survey_id: string }
        Returns: {
          id: string
          questions: Json
          title: string
        }[]
      }
      get_survey_responses_for_manager: {
        Args: { _survey_id: string }
        Returns: {
          answers: Json
          created_at: string
          department: string
          duration_ms: number
          full_name: string
          index_number: string
          is_identified: boolean
          quality_score: number
          respondent_label: string
          response_id: string
          user_type: string
          year: string
        }[]
      }
      get_survey_review: { Args: { _token: string }; Returns: Json }
      get_survey_share_card: { Args: { _survey_id: string }; Returns: Json }
      get_survey_tracking_scope: { Args: { _survey_id: string }; Returns: Json }
      get_university_survey_tracking: {
        Args: { _survey_id: string }
        Returns: {
          department: string
          full_name: string
          index_number: string
          responded_at: string
          student_id: string
          year: string
        }[]
      }
      grant_purchased_credits: {
        Args: {
          _amount_minor: number
          _credits: number
          _currency: string
          _pack_label: string
          _payload: Json
          _reference: string
          _user_id: string
        }
        Returns: boolean
      }
      grant_university_slots: {
        Args: { _raw?: Json; _reference: string }
        Returns: Json
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_academic_domain: { Args: { _domain: string }; Returns: boolean }
      is_alumni: { Args: { _user_id: string }; Returns: boolean }
      is_school_subscribed: { Args: { _domain: string }; Returns: boolean }
      is_student_eligible: { Args: { _user_id?: string }; Returns: boolean }
      is_survey_invited: { Args: { _survey_id: string }; Returns: boolean }
      list_lecturer_evaluations: {
        Args: { _lecturer_id: string }
        Returns: {
          course_code: string
          created_at: string
          expires_at: string
          is_active: boolean
          response_count: number
          response_goal: number
          survey_id: string
          title: string
        }[]
      }
      list_my_school_tracking_grants: {
        Args: Record<PropertyKey, never>
        Returns: {
          creator_name: string
          department: string
          expires_at: string
          is_active: boolean
          response_count: number
          response_goal: number
          school_name: string
          scope: string
          survey_id: string
          title: string
        }[]
      }
      list_universities: {
        Args: Record<PropertyKey, never>
        Returns: {
          domain: string
          members: number
          name: string
        }[]
      }
      list_university_surveys: {
        Args: Record<PropertyKey, never>
        Returns: {
          created_at: string
          creator_name: string
          expires_at: string
          id: string
          is_active: boolean
          response_count: number
          response_goal: number
          title: string
        }[]
      }
      make_survey_slug: {
        Args: { _id: string; _title: string }
        Returns: string
      }
      mark_donation_paid: {
        Args: { _raw: Json; _reference: string }
        Returns: {
          amount_ghs_pesewas: number
          created_at: string
          donor_email: string
          donor_name: string
          frequency: string
          id: string
          message: string | null
          paid_at: string | null
          paystack_reference: string
          raw: Json | null
          receipt_number: string | null
          receipt_sent_at: string | null
          status: string
          updated_at: string
          user_id: string | null
        }
        SetofOptions: {
          from: "*"
          to: "donations"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      my_referral_code: { Args: Record<PropertyKey, never>; Returns: string }
      my_school_onboarded: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      new_referral_code: { Args: Record<PropertyKey, never>; Returns: string }
      partner_stats: { Args: { _partner_id: string }; Returns: Json }
      record_partner_click: { Args: { _slug: string }; Returns: boolean }
      record_partner_payout: {
        Args: { _actor: string; _expected_paid: number; _partner_id: string }
        Returns: undefined
      }
      record_survey_funnel: {
        Args: { _stage: string; _survey_id: string; _token: string }
        Returns: undefined
      }
      redeem_promo_code: { Args: { _code: string }; Returns: Json }
      refund_purchased_credits: {
        Args: {
          _amount_minor: number
          _payload: Json
          _reference: string
          _refund_reference: string
        }
        Returns: boolean
      }
      registered_user_id_by_email: { Args: { _email: string }; Returns: string }
      request_credit_topup: {
        Args: { _amount: number; _reason: string }
        Returns: string
      }
      request_survey_review: {
        Args: { _email: string; _name?: string; _survey_id: string }
        Returns: string
      }
      require_admin_user: { Args: Record<PropertyKey, never>; Returns: string }
      reserve_promo_discount: {
        Args: { _code: string; _reference: string; _user: string }
        Returns: number
      }
      resolve_survey_link: {
        Args: { _key: string }
        Returns: {
          id: string
          slug: string
        }[]
      }
      school_admin_decide_topup: {
        Args: { _approve: boolean; _id: string; _note?: string }
        Returns: Json
      }
      school_admin_grant_survey_tracking: {
        Args: {
          _department?: string
          _recipient_email: string
          _scope: string
          _survey_id: string
        }
        Returns: string
      }
      school_admin_list_topups: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      school_admin_revoke_survey_tracking: {
        Args: { _grant_id: string }
        Returns: undefined
      }
      school_admin_tracking_overview: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      school_domain_matches: {
        Args: { _actual: string; _school: string }
        Returns: boolean
      }
      school_join_slug: {
        Args: { _domain: string; _name: string }
        Returns: string
      }
      school_survey_is_linked: {
        Args: { _school_domain: string; _survey_id: string }
        Returns: boolean
      }
      search_universities: {
        Args: { q: string }
        Returns: {
          country: string
          domain: string
          name: string
        }[]
      }
      submit_survey_review: {
        Args: { _approve: boolean; _comment?: string; _token: string }
        Returns: Json
      }
      survey_funnel_summary: { Args: { _days?: number }; Returns: Json }
      target_text_matches: {
        Args: { _actual: string; _target: string }
        Returns: boolean
      }
      transition_graduated_students: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      update_my_student_info: {
        Args: { _department: string; _index_number: string }
        Returns: undefined
      }
      valid_multi_choice_answer: {
        Args: { _answer: Json; _options: Json; _required: boolean }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin" | "user" | "manager" | "faculty"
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
      app_role: ["admin", "user", "manager", "faculty"],
    },
  },
} as const
