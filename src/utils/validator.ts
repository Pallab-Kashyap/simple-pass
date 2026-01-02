import APIError from "./APIError.js";

const validator = (data: any, schema: any): boolean => {
  const { error } = schema.validate(data, { abortEarly: false });
  if (error) {
    throw APIError.badRequest("Validation Error", error.details);
  }
  return true;
}

export default validator;
