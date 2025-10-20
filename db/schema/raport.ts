import { eq, sql } from "drizzle-orm";
import {
  pgEnum,
  pgTable,
  pgView,
  uuid,
  text,
  boolean,
  timestamp,
  date,
  jsonb,
  numeric,
  integer,
  bigint,
  index,
  uniqueIndex,
  type AnyPgColumn,
} from "drizzle-orm/pg-core";

export const roleTypeEnum = pgEnum("role_type", [
  "superadmin",
  "teacher",
  "student",
]);

export const semesterTypeEnum = pgEnum("semester_type", ["ganjil", "genap"]);

export const competencyTypeEnum = pgEnum("competency_type", [
  "cp",
  "tp",
  "kd",
  "other",
]);

export const assessmentTypeEnum = pgEnum("assessment_type", [
  "harian",
  "tugas",
  "projek",
  "pts",
  "uas",
  "sumatif",
  "lainnya",
]);

export const scoreStatusEnum = pgEnum("score_status", [
  "graded",
  "missing",
  "excused",
  "late",
]);

export const enrollmentStatusEnum = pgEnum("enrollment_status", [
  "active",
  "inactive",
  "moved",
]);

export const shareTypeEnum = pgEnum("share_type", [
  "public_link",
  "token",
  "email",
]);

export const subscriptionStatusEnum = pgEnum("subscription_status", [
  "active",
  "trialing",
  "past_due",
  "canceled",
]);

export const importTypeEnum = pgEnum("import_type", [
  "students",
  "classes",
  "enrollments",
  "assessments",
  "scores",
]);

export const exportTypeEnum = pgEnum("export_type", [
  "report_cards",
  "scores",
  "roster",
]);

export const jobStatusEnum = pgEnum("job_status", [
  "pending",
  "processing",
  "failed",
  "done",
]);

export const syncOpEnum = pgEnum("sync_op", ["insert", "update", "delete"]);

export const profiles = pgTable(
  "profiles",
  {
    id: uuid("id")
      .default(sql`auth.uid()`)
      .notNull()
      .primaryKey(),
    fullName: text("full_name"),
    role: roleTypeEnum("role").notNull(),
    avatarUrl: text("avatar_url"),
    schoolId: uuid("school_id").references(() => schools.id, {
      onDelete: "set null",
    }),
    isActive: boolean("is_active").default(true),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => ({
    roleIdx: index("profiles_role_idx").on(table.role),
    schoolIdx: index("profiles_school_idx").on(table.schoolId),
  }),
);

export const schools = pgTable(
  "schools",
  {
    id: uuid("id")
      .default(sql`gen_random_uuid()`)
      .notNull()
      .primaryKey(),
    name: text("name").notNull(),
    npsn: text("npsn"),
    address: text("address"),
    timezone: text("timezone").default("Asia/Jakarta"),
    createdBy: uuid("created_by").references((): AnyPgColumn => profiles.id, {
      onDelete: "set null",
    }),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => ({
    nameIdx: index("schools_name_idx").on(table.name),
  }),
);

export const academicYears = pgTable(
  "academic_years",
  {
    id: uuid("id")
      .default(sql`gen_random_uuid()`)
      .notNull()
      .primaryKey(),
    schoolId: uuid("school_id")
      .notNull()
      .references(() => schools.id, { onDelete: "cascade" }),
    label: text("label").notNull(),
    semester: semesterTypeEnum("semester").notNull(),
    startDate: date("start_date").notNull(),
    endDate: date("end_date").notNull(),
    isActive: boolean("is_active").default(true),
  },
  (table) => ({
    uniqueLabel: uniqueIndex("academic_years_school_label_semester_key").on(
      table.schoolId,
      table.label,
      table.semester,
    ),
    activeIdx: index("academic_years_active_idx").on(
      table.schoolId,
      table.isActive,
    ),
  }),
);

export const classes = pgTable(
  "classes",
  {
    id: uuid("id")
      .default(sql`gen_random_uuid()`)
      .notNull()
      .primaryKey(),
    schoolId: uuid("school_id")
      .notNull()
      .references(() => schools.id, { onDelete: "cascade" }),
    academicYearId: uuid("academic_year_id")
      .notNull()
      .references(() => academicYears.id, { onDelete: "cascade" }),
    name: text("name").notNull(),
    gradeLevel: integer("grade_level"),
    homeroomTeacherId: uuid("homeroom_teacher_id").references(
      () => profiles.id,
      {
        onDelete: "set null",
      },
    ),
  },
  (table) => ({
    uniqueName: uniqueIndex("classes_academic_year_id_name_key").on(
      table.academicYearId,
      table.name,
    ),
    academicYearIdx: index("classes_ay_idx").on(table.academicYearId),
  }),
);

export const curricula = pgTable(
  "curricula",
  {
    id: uuid("id")
      .default(sql`gen_random_uuid()`)
      .notNull()
      .primaryKey(),
    schoolId: uuid("school_id").references(() => schools.id, {
      onDelete: "set null",
    }),
    name: text("name").notNull(),
    version: text("version"),
    isNational: boolean("is_national").default(false),
    metadata: jsonb("metadata"),
  },
  (table) => ({
    uniqueName: uniqueIndex("curricula_school_id_name_version_key").on(
      table.schoolId,
      table.name,
      table.version,
    ),
    schoolIdx: index("curricula_school_idx").on(table.schoolId),
  }),
);

export const subjects = pgTable(
  "subjects",
  {
    id: uuid("id")
      .default(sql`gen_random_uuid()`)
      .notNull()
      .primaryKey(),
    schoolId: uuid("school_id")
      .notNull()
      .references(() => schools.id, { onDelete: "cascade" }),
    code: text("code"),
    name: text("name").notNull(),
    curriculumId: uuid("curriculum_id").references(() => curricula.id, {
      onDelete: "set null",
    }),
  },
  (table) => ({
    uniqueName: uniqueIndex("subjects_school_id_name_key").on(
      table.schoolId,
      table.name,
    ),
    schoolIdx: index("subjects_school_idx").on(table.schoolId),
  }),
);

export const competencies = pgTable(
  "competencies",
  {
    id: uuid("id")
      .default(sql`gen_random_uuid()`)
      .notNull()
      .primaryKey(),
    curriculumId: uuid("curriculum_id")
      .notNull()
      .references(() => curricula.id, { onDelete: "cascade" }),
    subjectId: uuid("subject_id")
      .notNull()
      .references(() => subjects.id, { onDelete: "cascade" }),
    code: text("code"),
    title: text("title").notNull(),
    type: competencyTypeEnum("type").notNull(),
    orderNo: integer("order_no"),
  },
  (table) => ({
    subjectIdx: index("competencies_subject_idx").on(table.subjectId),
  }),
);

export const teacherAssignments = pgTable(
  "teacher_assignments",
  {
    id: uuid("id")
      .default(sql`gen_random_uuid()`)
      .notNull()
      .primaryKey(),
    teacherId: uuid("teacher_id")
      .notNull()
      .references(() => profiles.id, { onDelete: "cascade" }),
    classId: uuid("class_id")
      .notNull()
      .references(() => classes.id, { onDelete: "cascade" }),
    subjectId: uuid("subject_id")
      .notNull()
      .references(() => subjects.id, { onDelete: "cascade" }),
    academicYearId: uuid("academic_year_id")
      .notNull()
      .references(() => academicYears.id, { onDelete: "cascade" }),
    active: boolean("active").default(true),
  },
  (table) => ({
    uniqueAssignment: uniqueIndex(
      "teacher_assignments_teacher_id_class_id_subject_id_academic_year_id_key",
    ).on(table.teacherId, table.classId, table.subjectId, table.academicYearId),
    teacherIdx: index("ta_teacher_idx").on(table.teacherId),
    classSubjectIdx: index("ta_class_subject_idx").on(
      table.classId,
      table.subjectId,
    ),
  }),
);

export const enrollments = pgTable(
  "enrollments",
  {
    id: uuid("id")
      .default(sql`gen_random_uuid()`)
      .notNull()
      .primaryKey(),
    studentId: uuid("student_id")
      .notNull()
      .references(() => profiles.id, { onDelete: "cascade" }),
    classId: uuid("class_id")
      .notNull()
      .references(() => classes.id, { onDelete: "cascade" }),
    academicYearId: uuid("academic_year_id")
      .notNull()
      .references(() => academicYears.id, { onDelete: "cascade" }),
    status: enrollmentStatusEnum("status").default("active"),
  },
  (table) => ({
    uniqueEnrollment: uniqueIndex(
      "enrollments_student_id_class_id_academic_year_id_key",
    ).on(table.studentId, table.classId, table.academicYearId),
    studentIdx: index("enrollments_student_idx").on(table.studentId),
  }),
);

export const assessments = pgTable(
  "assessments",
  {
    id: uuid("id")
      .default(sql`gen_random_uuid()`)
      .notNull()
      .primaryKey(),
    teacherAssignmentId: uuid("teacher_assignment_id")
      .notNull()
      .references(() => teacherAssignments.id, { onDelete: "cascade" }),
    title: text("title").notNull(),
    assessmentDate: date("assessment_date").notNull(),
    type: assessmentTypeEnum("type").notNull(),
    weight: numeric("weight", { precision: 5, scale: 2 }).default(sql`1.0`),
    competencyIds: uuid("competency_ids").array(),
    notes: text("notes"),
    attachmentFolderId: text("attachment_folder_id"),
  },
  (table) => ({
    taDateIdx: index("assessments_ta_date_idx").on(
      table.teacherAssignmentId,
      table.assessmentDate,
    ),
  }),
);

export const assessmentItems = pgTable(
  "assessment_items",
  {
    id: uuid("id")
      .default(sql`gen_random_uuid()`)
      .notNull()
      .primaryKey(),
    assessmentId: uuid("assessment_id")
      .notNull()
      .references(() => assessments.id, { onDelete: "cascade" }),
    studentId: uuid("student_id")
      .notNull()
      .references(() => profiles.id, { onDelete: "cascade" }),
    scoreRaw: numeric("score_raw", { precision: 7, scale: 2 }),
    scoreScaled: numeric("score_scaled", { precision: 7, scale: 2 }),
    status: scoreStatusEnum("status").default("graded"),
    evidenceUrl: text("evidence_url"),
    comment: text("comment"),
    syncedAt: timestamp("synced_at", { withTimezone: true }),
  },
  (table) => ({
    uniqueAssessmentItem: uniqueIndex(
      "assessment_items_assessment_id_student_id_key",
    ).on(table.assessmentId, table.studentId),
    studentIdx: index("ai_student_idx").on(table.studentId),
    assessmentIdx: index("ai_assessment_idx").on(table.assessmentId),
  }),
);

export const gradeScales = pgTable(
  "grade_scales",
  {
    id: uuid("id")
      .default(sql`gen_random_uuid()`)
      .notNull()
      .primaryKey(),
    schoolId: uuid("school_id")
      .notNull()
      .references(() => schools.id, { onDelete: "cascade" }),
    name: text("name").notNull(),
    rules: jsonb("rules"),
  },
  (table) => ({
    uniqueName: uniqueIndex("grade_scales_school_id_name_key").on(
      table.schoolId,
      table.name,
    ),
  }),
);

export const reportCards = pgTable(
  "report_cards",
  {
    id: uuid("id")
      .default(sql`gen_random_uuid()`)
      .notNull()
      .primaryKey(),
    studentId: uuid("student_id")
      .notNull()
      .references(() => profiles.id, { onDelete: "cascade" }),
    classId: uuid("class_id")
      .notNull()
      .references(() => classes.id, { onDelete: "cascade" }),
    academicYearId: uuid("academic_year_id")
      .notNull()
      .references(() => academicYears.id, { onDelete: "cascade" }),
    finalScores: jsonb("final_scores"),
    narratives: jsonb("narratives"),
    attendanceSummary: jsonb("attendance_summary"),
    signatureUrls: jsonb("signature_urls"),
    publishedAt: timestamp("published_at", { withTimezone: true }),
  },
  (table) => ({
    uniqueReportCard: uniqueIndex(
      "report_cards_student_id_class_id_academic_year_id_key",
    ).on(table.studentId, table.classId, table.academicYearId),
    studentIdx: index("report_cards_student_idx").on(table.studentId),
  }),
);

export const reportShares = pgTable(
  "report_shares",
  {
    id: uuid("id")
      .default(sql`gen_random_uuid()`)
      .notNull()
      .primaryKey(),
    reportCardId: uuid("report_card_id")
      .notNull()
      .references(() => reportCards.id, { onDelete: "cascade" }),
    shareType: shareTypeEnum("share_type").notNull(),
    token: text("token"),
    email: text("email"),
    expiresAt: timestamp("expires_at", { withTimezone: true }),
    createdBy: uuid("created_by")
      .notNull()
      .references(() => profiles.id, { onDelete: "set null" }),
  },
  (table) => ({
    tokenIdx: index("report_shares_token_idx").on(table.token),
  }),
);

export const plans = pgTable(
  "plans",
  {
    id: uuid("id")
      .default(sql`gen_random_uuid()`)
      .notNull()
      .primaryKey(),
    code: text("code").notNull(),
    name: text("name").notNull(),
    features: jsonb("features"),
    priceId: text("price_id"),
    isActive: boolean("is_active").default(true),
  },
  (table) => ({
    uniqueCode: uniqueIndex("plans_code_key").on(table.code),
  }),
);

export const subscriptions = pgTable(
  "subscriptions",
  {
    id: uuid("id")
      .default(sql`gen_random_uuid()`)
      .notNull()
      .primaryKey(),
    schoolId: uuid("school_id")
      .notNull()
      .references(() => schools.id, { onDelete: "cascade" }),
    planId: uuid("plan_id")
      .notNull()
      .references(() => plans.id, { onDelete: "restrict" }),
    status: subscriptionStatusEnum("status").default("active"),
    currentPeriodStart: timestamp("current_period_start", {
      withTimezone: true,
    }),
    currentPeriodEnd: timestamp("current_period_end", {
      withTimezone: true,
    }),
    cancelAtPeriodEnd: boolean("cancel_at_period_end").default(false),
    paymentProviderRef: text("payment_provider_ref"),
  },
  (table) => ({
    uniqueSchool: uniqueIndex("subscriptions_school_id_key").on(table.schoolId),
  }),
);

export const usageLimits = pgTable(
  "usage_limits",
  {
    id: uuid("id")
      .default(sql`gen_random_uuid()`)
      .notNull()
      .primaryKey(),
    planId: uuid("plan_id")
      .notNull()
      .references(() => plans.id, { onDelete: "cascade" }),
    key: text("key").notNull(),
    valueInt: integer("value_int"),
    valueText: text("value_text"),
  },
  (table) => ({
    uniqueKey: uniqueIndex("usage_limits_plan_id_key_key").on(
      table.planId,
      table.key,
    ),
  }),
);

export const promotions = pgTable(
  "promotions",
  {
    id: uuid("id")
      .default(sql`gen_random_uuid()`)
      .notNull()
      .primaryKey(),
    code: text("code").notNull(),
    title: text("title"),
    metadata: jsonb("metadata"),
    startsAt: timestamp("starts_at", { withTimezone: true }),
    endsAt: timestamp("ends_at", { withTimezone: true }),
    isActive: boolean("is_active").default(true),
  },
  (table) => ({
    uniqueCode: uniqueIndex("promotions_code_key").on(table.code),
  }),
);

export const schoolPromotions = pgTable(
  "school_promotions",
  {
    id: uuid("id")
      .default(sql`gen_random_uuid()`)
      .notNull()
      .primaryKey(),
    schoolId: uuid("school_id")
      .notNull()
      .references(() => schools.id, { onDelete: "cascade" }),
    promotionId: uuid("promotion_id")
      .notNull()
      .references(() => promotions.id, { onDelete: "cascade" }),
    appliedAt: timestamp("applied_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => ({
    uniquePromotion: uniqueIndex("school_promotions_school_id_promotion_id_key").on(
      table.schoolId,
      table.promotionId,
    ),
  }),
);

export const importJobs = pgTable("import_jobs", {
  id: uuid("id")
    .default(sql`gen_random_uuid()`)
    .notNull()
    .primaryKey(),
  schoolId: uuid("school_id")
    .notNull()
    .references(() => schools.id, { onDelete: "cascade" }),
  createdBy: uuid("created_by")
    .notNull()
    .references(() => profiles.id, { onDelete: "set null" }),
  type: importTypeEnum("type").notNull(),
  status: jobStatusEnum("status").default("pending"),
  fileUrl: text("file_url").notNull(),
  mapping: jsonb("mapping"),
  errorReportUrl: text("error_report_url"),
  createdAt: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
  finishedAt: timestamp("finished_at", { withTimezone: true }),
});

export const exportJobs = pgTable("export_jobs", {
  id: uuid("id")
    .default(sql`gen_random_uuid()`)
    .notNull()
    .primaryKey(),
  schoolId: uuid("school_id")
    .notNull()
    .references(() => schools.id, { onDelete: "cascade" }),
  createdBy: uuid("created_by")
    .notNull()
    .references(() => profiles.id, { onDelete: "set null" }),
  type: exportTypeEnum("type").notNull(),
  status: jobStatusEnum("status").default("pending"),
  filters: jsonb("filters"),
  resultUrl: text("result_url"),
  createdAt: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
  finishedAt: timestamp("finished_at", { withTimezone: true }),
});

export const auditLogs = pgTable(
  "audit_logs",
  {
    id: bigint("id", { mode: "bigint" })
      .generatedAlwaysAsIdentity()
      .notNull()
      .primaryKey(),
    actorId: uuid("actor_id"),
    schoolId: uuid("school_id"),
    action: text("action").notNull(),
    entity: text("entity"),
    entityId: text("entity_id"),
    meta: jsonb("meta"),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => ({
    schoolTimeIdx: index("audit_school_time_idx").on(
      table.schoolId,
      table.createdAt,
    ),
  }),
);

export const syncBoxes = pgTable(
  "sync_boxes",
  {
    id: bigint("id", { mode: "bigint" })
      .generatedAlwaysAsIdentity()
      .notNull()
      .primaryKey(),
    profileId: uuid("profile_id")
      .notNull()
      .references(() => profiles.id, { onDelete: "cascade" }),
    tableName: text("table").notNull(),
    rowId: text("row_id").notNull(),
    op: syncOpEnum("op").notNull(),
    payload: jsonb("payload"),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
    syncedAt: timestamp("synced_at", { withTimezone: true }),
  },
  (table) => ({
    profileTimeIdx: index("sync_boxes_profile_time_idx").on(
      table.profileId,
      table.createdAt,
    ),
  }),
);

export const vStudentGrades = pgView("v_student_grades").as((qb) =>
  qb
    .select({
      studentId: assessmentItems.studentId,
      subjectId: teacherAssignments.subjectId,
      academicYearId: teacherAssignments.academicYearId,
      averageScore: sql<number>`AVG(COALESCE(${assessmentItems.scoreScaled}, ${assessmentItems.scoreRaw}))`.as(
        "average_score",
      ),
      assessmentCount: sql<number>`COUNT(${assessmentItems.id})`.as(
        "assessment_count",
      ),
      lastAssessmentDate: sql<Date>`MAX(${assessments.assessmentDate})`.as(
        "last_assessment_date",
      ),
    })
    .from(assessmentItems)
    .innerJoin(
      assessments,
      eq(assessmentItems.assessmentId, assessments.id),
    )
    .innerJoin(
      teacherAssignments,
      eq(assessments.teacherAssignmentId, teacherAssignments.id),
    )
    .groupBy(
      assessmentItems.studentId,
      teacherAssignments.subjectId,
      teacherAssignments.academicYearId,
    )
);
