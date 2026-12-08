import dayjs from "dayjs";
export const normalizeModalInitialValues = (type, record = {}) => {
  record = record || {};
  if (type === "education") {
    return {
      ...record,
      educationTypeId: record.educationTypeId || record.educationType || "",
      courseType: record.courseType || "Full Time",
      courseName: record.courseName || "",
      specialization: record.specialization || "",
      university: record.university || record.institution || "",
      marksSecured: record.marksSecured || "",
      yearOfPassing: record.yearOfPassing ? dayjs(String(record.yearOfPassing)) : null,
      documentTypeId: record.documentTypeId || "",
    };
  }
  if (type === "employment") {
    return {
      ...record,
      companyName: record.companyName || record.company || "",
      designationTypeId: record.designationTypeId || record.designationType || record.designation || "",
      startDate: record.startDate ? dayjs(record.startDate) : null,
      endDate: record.endDate ? dayjs(record.endDate) : null,
      salary: record.salary ?? "",
      salaryType: record.salaryType || "",
      currency: record.currency || "EUR",
      description: record.description || "",
      documentTypeId: record.documentTypeId || "",
    };
  }
  if (type === "training") {
    return {
      ...record,
      courseName: record.courseName || record.trainingName || "",
      organization: record.organization || record.provider || "",
      grade: record.grade || "",
      startDate: record.startDate ? dayjs(record.startDate) : null,
      endDate: record.endDate ? dayjs(record.endDate) : null,
      documentTypeId: record.documentTypeId || "",
    };
  }
  if (type === "bank") {
    return {
      ...record,
      accountHolderName: record.accountHolderName || "",
      accountNo: record.accountNo || record.accountNumber || "",
      ifscCode: record.ifscCode || record.swiftCode || "",
      branchName: record.branchName || "",
      bankName: record.bankName || "",
      bank: String(record.bank || record.defaultBank || "false") === "true",
    };
  }
  return record;
};


