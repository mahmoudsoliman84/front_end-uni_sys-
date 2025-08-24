export interface EnrollmentDTO {
  enrollmentId?: number;
  studentId: number;
  courseId: number;
  enrollmentDate?: Date;
  status?: string;
}

export interface EnrollmentWithDetailsDTO extends EnrollmentDTO {
  studentName?: string;
  courseName?: string;
  facultyName?: string;
}
