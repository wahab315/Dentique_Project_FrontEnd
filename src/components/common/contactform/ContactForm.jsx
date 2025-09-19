import Image from "next/image";
import { Formik } from "formik";
import * as Yup from "yup";
import axios from "axios";
import { toast } from "react-toastify";
const validationSchema = Yup.object({
  patientName: Yup.string()
    .matches(/^[A-Za-z\s]+$/, "Enter valid name")
    .required("Enter valid name"),
  patientEmail: Yup.string()
    .email("Invalid email address")
    .required("Email is required"),
  patientPhone: Yup.string()
    .matches(/^[0-9]+$/, "Only numbers are allowed")
    .min(10, "Phone should have minimum 10 digits")
    .max(15, "Phone should have maximum 15 digits")
    .required("Phone number is required"),
  patientService: Yup.string().required("Service is required"),
  patientMessage: Yup.string().required("Message is required"),
});

function ContactForm() {
  return (
    <section
      id="contact-us-form"
      className="bg-[#F4F4F4] py-[6.5rem] customeSm:py-[13.5rem] px-[2rem]"
    >
      <Formik
        initialValues={{
          patientName: "",
          patientEmail: "",
          patientPhone: "",
          patientService: "",
          patientMessage: "",
        }}
        validationSchema={validationSchema}
        onSubmit={async (values, { resetForm }) => {
          try {
            const promises = [];

            promises.push(
              axios.post(
                `${process.env.NEXT_PUBLIC_EMAIL_URL}/emails?type=leads&to=${process.env.NEXT_PUBLIC_EMAIL_TO}`,
                { ...values, patientEmail: values.patientEmail.toLowerCase() },
              ),
            );

            promises.push(
              axios.post(
                `${
                  process.env.NEXT_PUBLIC_EMAIL_URL
                }/emails?type=thanks&to=${values.patientEmail.toLowerCase()}`,
                { ...values, patientEmail: values.patientEmail.toLowerCase() },
              ),
            );

            await Promise.allSettled(promises);

            toast("Thank you for contacting us");
            resetForm();
          } catch (error) {
            toast("Some error occured");
            console.error(error);
          }
        }}
      >
        {({
          values,
          errors,
          touched,
          handleChange,
          handleBlur,
          handleSubmit,
          isSubmitting,
        }) => (
          <form
            className="max-w-[129.1rem] mx-auto"
            onSubmit={handleSubmit}
            id="appointment"
          >
            <h2 className="mb-[4rem] customeSm:mb-[8.1rem] text-[5.3rem]  customeSm:text-[6.451rem] text-center">
              Contact Us
            </h2>
            <div className="md:grid flex flex-col md:grid-cols-2 gap-[2.37rem] w-full">
              {/* patientName */}
              <div className="">
                <div
                  className={`md:py-6 md:px-8 p-5 rounded-[.6rem] border bg-white flex items-center ${
                    errors.patientName && touched.patientName
                      ? "border-red-400"
                      : ""
                  }`}
                >
                  <input
                    type="text"
                    name="patientName"
                    id="patientName"
                    placeholder="Full Name"
                    className="p-0 w-full border-none outline-none placeholder:text-[#141414BF] text-[1.8rem]"
                    onChange={handleChange}
                    onBlur={handleBlur}
                    value={values.patientName}
                  />
                  <Image
                    src="/icons/person.svg"
                    width={20}
                    height={20}
                    className="object-contain"
                    alt="img"
                  />
                </div>
                {errors.patientName && touched.patientName && (
                  <span className="text-[1.4rem] text-red-400 font-bold">
                    {errors.patientName}
                  </span>
                )}
              </div>
              {/* patientEmail */}
              <div className="">
                <div
                  className={`md:py-6 md:px-8 p-5 rounded-[.6rem] border bg-white flex items-center ${
                    errors.patientEmail && touched.patientEmail
                      ? "border-red-400"
                      : ""
                  }`}
                >
                  <input
                    type="text"
                    name="patientEmail"
                    id="patientEmail"
                    placeholder="Email Address"
                    className="p-0 w-full border-none outline-none placeholder:text-[#141414BF] text-[1.8rem]"
                    onChange={handleChange}
                    onBlur={handleBlur}
                    value={values.patientEmail}
                  />
                  <Image
                    src="/icons/mail.svg"
                    width={26}
                    height={26}
                    className="object-contain"
                    alt="img"
                  />
                </div>
                {errors.patientEmail && touched.patientEmail && (
                  <span className="text-[1.4rem] text-red-400 font-bold">
                    {errors.patientEmail}
                  </span>
                )}
              </div>
              {/* patientPhone */}
              <div className="flex flex-col gap-2">
                <div
                  className={`md:py-6 md:px-8 p-5 rounded-[.6rem] border bg-white flex items-center ${
                    errors.patientPhone && touched.patientPhone
                      ? "border-red-400"
                      : ""
                  }`}
                >
                  <input
                    type="text"
                    name="patientPhone"
                    id="patientPhone"
                    placeholder="Phone Number"
                    className="p-0 w-full border-none outline-none placeholder:text-[#141414BF] text-[1.8rem]"
                    onChange={handleChange}
                    onBlur={handleBlur}
                    value={values.patientPhone}
                  />
                  <Image
                    src="/icons/number.svg"
                    width={26}
                    height={26}
                    className="object-contain"
                    alt="img"
                  />
                </div>
                {errors.patientPhone && touched.patientPhone && (
                  <span className="text-[1.4rem] text-red-400 font-bold">
                    {errors.patientPhone}
                  </span>
                )}
              </div>
              {/* patientService */}
              <div className="flex flex-col gap-2">
                <div
                  className={`md:py-6 md:px-8 p-5 rounded-[.6rem] border bg-white flex items-center ${
                    errors.patientService && touched.patientService
                      ? "border-red-400"
                      : ""
                  }`}
                >
                  <input
                    type="text"
                    name="patientService"
                    id="patientService"
                    placeholder="Subject"
                    className="p-0 w-full border-none outline-none placeholder:text-[#141414BF] text-[1.8rem]"
                    onChange={handleChange}
                    onBlur={handleBlur}
                    value={values.patientService}
                  />
                  <Image
                    src="/icons/subject.svg"
                    width={26}
                    height={26}
                    className="object-contain"
                    alt="img"
                  />
                </div>
                {errors.patientService && touched.patientService && (
                  <span className="text-[1.4rem] text-red-400 font-bold">
                    {errors.patientService}
                  </span>
                )}
              </div>
              <div className="col-span-2 w-full flex flex-col gap-2 relative">
                <textarea
                  name="patientMessage"
                  id="patientMessage"
                  placeholder="Write here message"
                  rows={6}
                  className={`col-span-2 md:py-6 md:px-8 p-5 rounded-[.6rem] border bg-white resize-none outline-none w-full placeholder:text-[#141414BF] text-[1.8rem] ${
                    errors.patientMessage && touched.patientMessage
                      ? "border-red-400"
                      : ""
                  }`}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  value={values.patientMessage}
                />

                {errors.patientMessage && touched.patientMessage && (
                  <span className="text-[1.4rem] text-red-400 font-bold">
                    {errors.patientMessage}
                  </span>
                )}
              </div>
            </div>

            <center>
              <button
                type="submit"
                className={`mt-[5.9rem]  py-[2.6rem] px-[7rem] text-[2.2rem] rounded-md text-white bg-[#AF7D44]  font-bold ${
                  isSubmitting ? "opacity-50 cursor-not-allowed" : ""
                }`}
                disabled={isSubmitting}
              >
                Send Message
              </button>
            </center>
          </form>
        )}
      </Formik>
    </section>
  );
}

export default ContactForm;
