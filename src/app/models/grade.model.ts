export interface GradeDTO {
  gradeId?: number;
  enrollmentId: number;
  grade: number;
  gradeDate?: Date;
  comments?: string;
}

export interface GradeWithDetailsDTO extends GradeDTO {
  studentName?: string;
  courseName?: string;
  facultyName?: string;
  enrollmentDate?: Date;
}
