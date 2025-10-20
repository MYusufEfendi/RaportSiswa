export const inventoriku = {
  app: {
    name: "InventoriKu",
    description:
      "Aplikasi inventori perusahaan/gudang 100% online untuk mengelola barang masuk, keluar, transfer, dan rusak dengan peran lengkap.",
    principles: [
      "Online-only, realtime (Supabase Realtime) tanpa mode offline",
      "Input super cepat: shortcut keyboard, scan barcode/QR, batch entry, auto-suggest",
      "Desain ramah semua umur: font besar, kontras tinggi, mode sederhana/lanjutan",
      "Audit trail menyeluruh",
      "Multi-gudang, multi-SPV dengan relasi 1 SPV : many Karyawan",
    ],
  },
  plans: {
    free: {
      label: "Free",
      limits: {
        max_organizations: 1,
        max_warehouses: 2,
        max_items: 500,
        max_users_per_org: 5,
        max_transactions_per_month: 2000,
        max_custom_fields_per_item: 3,
        import_export: "CSV import only (10k rows/bulan)",
        integrations: [] as string[],
        retention_days: 365,
      },
      features: {
        core_inventory: true,
        barcode_scan: true,
        batch_input: true,
        transfer_between_warehouses: true,
        damage_adjustments: true,
        basic_reports: true,
        role_permissions: "SPV & Karyawan",
        api_access: false,
        webhooks: false,
        approval_workflow: "single-step",
        support: "community",
      },
    },
    pro: {
      label: "Pro",
      limits: {
        max_organizations: 5,
        max_warehouses: 50,
        max_items: 100000,
        max_users_per_org: 100,
        max_transactions_per_month: 1000000,
        max_custom_fields_per_item: 20,
        import_export: "CSV & XLSX (tanpa batas wajar)",
        integrations: [
          "Telegram Bot",
          "WhatsApp notification (via provider)",
          "GSheet sync",
        ],
        retention_days: 3650,
      },
      features: {
        everything_in_free: true,
        api_access: true,
        webhooks: true,
        approval_workflow: "multi-step",
        advanced_reports: true,
        cycle_count: true,
        low_stock_alerts: true,
        purchase_sales_links: true,
        label_printing: true,
        sso_saml_oidc: true,
        support: "priority",
      },
    },
  },
  roles: {
    platform_super_admin: {
      scope: "global",
      can: [
        "manage_plans",
        "manage_billing",
        "suspend_org",
        "view_platform_metrics",
      ],
    },
    spv: {
      scope: "organization",
      can: [
        "invite_users",
        "assign_roles",
        "create_warehouse",
        "create_item",
        "set_min_max",
        "approve_transactions",
        "view_all_reports",
        "configure_integrations",
      ],
    },
    karyawan: {
      scope: "organization",
      can: [
        "create_draft_transactions",
        "post_transactions_if_allowed",
        "scan_inbound_outbound",
        "view_own_tasks",
        "view_item_basic",
      ],
    },
  },
  permissionMatrix: [
    { resource: "items", spv: "CRUD", karyawan: "R + create_suggest" },
    { resource: "warehouses", spv: "CRUD", karyawan: "R" },
    {
      resource: "stock_ledger",
      spv: "CRU (no delete)",
      karyawan: "C (if allowed) + R own",
    },
    { resource: "users", spv: "invite/disable within org", karyawan: "none" },
    { resource: "reports", spv: "all", karyawan: "basic" },
    { resource: "settings", spv: "all", karyawan: "none" },
  ],
  workflows: {
    inbound_grn: {
      name: "Barang Masuk",
      steps: [
        "scan/entry",
        "validasi qty & harga opsional",
        "pilih gudang & lokasi",
        "submit draft",
        "approve (SPV)",
      ],
      stock_effect: "increase",
      speed_features: [
        "scan barcode",
        "paste multi-line",
        "template pemasok",
        "auto-fill satuan",
      ],
    },
    outbound_gi: {
      name: "Barang Keluar",
      steps: [
        "scan/entry",
        "validasi ketersediaan",
        "alokasi lot/expiry (opsional)",
        "submit",
        "approve (opsional)",
      ],
      stock_effect: "decrease",
      speed_features: [
        "quick-add by code",
        "hotkeys",
        "search-as-you-type",
      ],
    },
    transfer: {
      name: "Transfer Antar Gudang",
      steps: [
        "pilih asal & tujuan",
        "scan",
        "kunci stok asal",
        "dispatch",
        "receive di tujuan",
      ],
      stock_effect: "move",
      speed_features: ["scan in-out simetris", "template rute"],
    },
    adjustment_damage: {
      name: "Barang Rusak/Hilang/Opname",
      steps: [
        "pilih tipe (damage/loss/gain)",
        "catat alasan & foto",
        "approve SPV",
      ],
      stock_effect: "+/- sesuai tipe",
      speed_features: ["foto dari kamera", "penanda batch/expiry"],
    },
    cycle_count: {
      name: "Stock Opname Parsial",
      steps: ["buat jadwal", "scan hitung", "rekonsiliasi selisih", "post adjustment"],
      pro_only: true,
    },
  },
  uiDesign: {
    themes: ["High Contrast", "Normal"],
    font_min_px: 16,
    iconography: "besar-berlabel",
    navigation: [
      "Dashboard",
      "Transaksi",
      "Barang",
      "Gudang",
      "Laporan",
      "Pengaturan",
    ],
    input_patterns: [
      "satu kolom fokus dengan hotkeys",
      "dialog full-screen untuk batch",
      "auto-focus field berikutnya",
      "feedback suara opsional",
    ],
    fast_actions: [
      "F1: Barang Masuk",
      "F2: Barang Keluar",
      "F3: Transfer",
      "F4: Adjust",
      "F9: Cari Barang",
    ],
  },
  supabase: {
    schema: "public",
    tables: [
      "organizations",
      "profiles",
      "org_members",
      "warehouses",
      "locations",
      "items",
      "partners",
      "transactions",
      "transaction_lines",
      "stock_ledger",
      "stock_snapshot_daily",
      "webhooks",
      "api_keys",
      "audit_logs",
      "billing_subscriptions",
      "limits_counters",
    ],
    views: ["v_stock_on_hand", "v_low_stock"],
    rls: true,
    triggers: [
      "trg_post_transaction",
      "trg_limits_guard",
      "fn_can_post",
      "edge_webhook_dispatch",
    ],
  },
  superAdminConsole: {
    features: [
      "Kelola organisasi, status, plan",
      "Lihat metrik global: org aktif, transaksi/hari",
      "Blokir/suspend penyalahgunaan",
      "Atur harga & promosi plan",
      "Laporan penggunaan limit",
    ],
  },
  reports: {
    basic: [
      "Kartu Stok per Item",
      "Persediaan Saat Ini per Gudang",
      "Barang Masuk/Keluar per Periode",
    ],
    advanced_pro: [
      "Aging Persediaan (expiry/batch)",
      "Nilai Persediaan by unit_cost",
      "Analitik Selisih Opname",
      "Top Fast-Moving Items",
    ],
  },
  speedInputBlueprints: {
    barcode_scan: {
      formats: ["EAN13", "UPC", "Code128", "QR"],
      behaviour:
        "auto-submit saat qty default = 1, gunakan x5 untuk qty 5",
    },
    paste_multiline: {
      example: "SKU123,10\nSKU999,4",
      parser: "delimiter auto-detect (, ; tab)",
    },
    batch_dialog: {
      max_lines: 500,
      validation: "real-time, highlight merah jika stok kurang",
    },
  },
  limitsEnforcement: {
    items:
      "on create: check count(items where org_id=?) < plan.max_items",
    warehouses:
      "on create: check count(warehouses where org_id=?) < plan.max_warehouses",
    users:
      "on invite: check count(org_members where org_id=?) < plan.max_users_per_org",
    transactions:
      "before insert: limits_counters.transactions_count + 1 <= plan.max_transactions_per_month",
  },
  integrations: {
    alerts: ["Email", "Telegram Bot", "WhatsApp (pro)"],
    label_printing: ["ZPL raw print (pro)", "PDF label A4"],
    sheets_sync: {
      direction: "one-way export or two-way (pro)",
      frequency: "manual/15m/hourly",
    },
  },
  apiContractsPro: {
    auth: "Bearer api_keys.hash",
    endpoints: [
      {
        method: "GET",
        path: "/v1/stock/oh",
        query: ["item_id", "warehouse_id"],
      },
      {
        method: "POST",
        path: "/v1/transactions",
        body: {
          type: "IN|OUT|TRANSFER|ADJUST_",
          warehouse_id: "uuid",
          lines: [{ item_id: "uuid", qty: "number", batch_no: "string?" }],
        },
      },
    ],
    webhooks_events: ["transaction.posted", "stock.low"],
  },
  seedDataExamples: {
    organizations: [
      {
        id: "00000000-0000-0000-0000-000000000001",
        name: "PT Contoh Jaya",
        plan: "free",
      },
    ],
    warehouses: [
      {
        id: "00000000-0000-0000-0000-0000000000a1",
        org_id: "00000000-0000-0000-0000-000000000001",
        name: "Gudang Pusat",
      },
    ],
    items: [
      {
        id: "00000000-0000-0000-0000-00000000i001",
        org_id: "00000000-0000-0000-0000-000000000001",
        sku: "SKU-001",
        name: "Kardus Besar",
        uom: "PCS",
      },
    ],
    org_members: [
      {
        id: "00000000-0000-0000-0000-0000000000m1",
        org_id: "00000000-0000-0000-0000-000000000001",
        user_id: "00000000-0000-0000-0000-0000000000u1",
        role: "spv",
      },
      {
        id: "00000000-0000-0000-0000-0000000000m2",
        org_id: "00000000-0000-0000-0000-000000000001",
        user_id: "00000000-0000-0000-0000-0000000000u2",
        role: "karyawan",
        supervisor_id: "00000000-0000-0000-0000-0000000000m1",
      },
    ],
  },
  uxCopy: {
    low_stock_warning:
      "Stok menipis untuk {{item_name}} di {{warehouse_name}}. Sisa: {{qty_oh}} (min: {{min_stock}}).",
    post_success: "Transaksi #{{ref_no}} berhasil diposting.",
    limit_reached: "Batas paket tercapai untuk fitur ini. Tingkatkan ke Pro untuk melanjutkan.",
  },
  nonFunctional: {
    availability_target: "99.9%",
    response_time_p95_ms: 200,
    data_retention_days: { free: 365, pro: 3650 },
    backup: "daily",
    privacy: "Row Level Security per organisasi",
    logging: "audit_logs + Edge log",
  },
} as const;

export type InventorikuData = typeof inventoriku;
