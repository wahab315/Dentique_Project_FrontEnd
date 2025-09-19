import Image from "next/image";
import { useEffect, useState } from "react";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import "react-datepicker/dist/react-datepicker.css";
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

  dentalPractice: Yup.string().required("Dental practice name is required"),
  patientAppointmentDate: Yup.date(),
  patientAppointmentTime: Yup.string(),
});

const HeroForm = () => {
  const [, setFormValues] = useState(null);
  const [, setDateErrors] = useState(false);
  const [bookingSubmitting, setBookingSubmitting] = useState(false);

  const openPopupWindow = (values) => {
    setBookingSubmitting(true);
    localStorage.setItem("withAppointment", false);
    const width = 800;
    const height = 630;
    const left = (window.screen.width - width) / 2;
    const top = (window.screen.height - height) / 2;

    const popupWindow = window.open(
      `${process.env.NEXT_PUBLIC_UTILS_URL}/bookings/${
        process.env.NEXT_PUBLIC_BOOKINGS_ID
      }/services/${
        process.env.NEXT_PUBLIC_BOOKINGS_SERVICE_ID
      }/appointments?patientName=${
        values.patientName
      }&patientEmail=${values.patientEmail.toLowerCase()}&patientPhone=${
        values.patientPhone
      }&patientService=${values.patientService}&category=${
        values.dentalPractice
      }&businessEmail=${process.env.NEXT_PUBLIC_EMAIL_TO.toLowerCase()}&timezone=${
        process.env.NEXT_PUBLIC_TIMEZONE
      }`,
      "popupWindow",
      `width=${width},height=${height},left=${left},top=${top}`,
    );

    const checkIfWindowClosed = setInterval(() => {
      if (popupWindow.closed) {
        clearInterval(checkIfWindowClosed);
        toast("Thank you for contacting us");
        setFormValues(null);
        setDateErrors(false);
        setBookingSubmitting(false);
      }
    }, 500);
  };

  useEffect(() => {
    const handleBeforeUnload = (event) => {
      if (bookingSubmitting) {
        event.preventDefault();
        event.returnValue = "";
      }
    };

    if (bookingSubmitting) {
      window.addEventListener("beforeunload", handleBeforeUnload);
    } else {
      window.removeEventListener("beforeunload", handleBeforeUnload);
    }

    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };
  }, [bookingSubmitting]);

  return (
    <>
      <Formik
        initialValues={{
          patientName: "",
          patientEmail: "",
          patientPhone: "",
          patientService: "",
          dentalPractice: "",
          patientAppointmentDate: "",
          patientAppointmentTime: "",
        }}
        validationSchema={validationSchema}
        onSubmit={(values, { resetForm }) => {
          openPopupWindow(values);
          setFormValues(values);
          resetForm();
        }}
      >
        {({ values, errors, touched, setFieldValue, isSubmitting }) => (
          <>
            <Form className="w-[48.8rem] p-[3.15rem] border rounded-[2.1rem] shadow-md bg-white z-20">
              <h1 className="text-[2.4rem] leading=[4.1rem] mb-[2.3rem] font-custom text-center">
                Schedule Your Free Consultation
              </h1>

              <div className="flex flex-col gap-[1.5rem]">
                {/* Name */}
                <div className="flex flex-col">
                  <div className="border rounded-[1.2rem] overflow-hidden flex flex-col">
                    <div className="flex">
                      <div className="px-[1.3rem] py-[1.35rem] border-r rounded-tl-lg rounded-bl-lg bg-[#F2F2F2]">
                        <Image
                          src="/icons/form/person.svg"
                          alt="person"
                          width={21}
                          height={25}
                          className="object-contain"
                        />
                      </div>
                      <input
                        type="text"
                        name="patientName"
                        placeholder="Full name"
                        className="border-none outline-none w-full px-[2.6rem] text-[1.4rem] font-custom"
                        value={values.patientName}
                        onChange={(e) =>
                          setFieldValue("patientName", e.target.value)
                        }
                      />
                    </div>
                  </div>
                  {errors.patientName && touched.patientName ? (
                    <span className="text-xs mt-1 text-red-500">
                      {errors.patientName}
                    </span>
                  ) : null}
                </div>
                {/* Email */}
                <div className="flex flex-col">
                  <div className="border rounded-[1.2rem] overflow-hidden flex flex-col">
                    <div className="flex">
                      <div className="px-[1.3rem] py-[1.35rem] border-r rounded-tl-lg rounded-bl-lg bg-[#F2F2F2]">
                        <Image
                          src="/icons/form/email.svg"
                          alt="email"
                          width={25}
                          height={25}
                          className="object-contain"
                        />
                      </div>
                      <input
                        type="text"
                        name="patientEmail"
                        placeholder="Email Address"
                        className="border-none outline-none w-full px-[2.6rem] text-[1.4rem] font-custom"
                        value={values.patientEmail}
                        onChange={(e) =>
                          setFieldValue("patientEmail", e.target.value)
                        }
                      />
                    </div>
                  </div>
                  {errors.patientEmail && touched.patientEmail ? (
                    <span className="text-xs mt-1 text-red-500">
                      {errors.patientEmail}
                    </span>
                  ) : null}
                </div>
                {/* Phone Number */}
                <div className="flex flex-col">
                  <div className="border rounded-[1.2rem] overflow-hidden flex flex-col">
                    <div className="flex">
                      <div className="px-[1.3rem] py-[1.35rem] border-r rounded-tl-lg rounded-bl-lg bg-[#F2F2F2]">
                        <Image
                          src="/icons/form/phone.svg"
                          alt="phone"
                          width={25}
                          height={25}
                          className="object-contain"
                        />
                      </div>
                      <input
                        type="text"
                        name="patientPhone"
                        placeholder="Phone Number"
                        className="border-none outline-none w-full px-[2.6rem] text-[1.4rem] font-custom"
                        value={values.patientPhone}
                        onChange={(e) =>
                          setFieldValue("patientPhone", e.target.value)
                        }
                      />
                    </div>
                  </div>
                  {errors.patientPhone && touched.patientPhone ? (
                    <span className="text-xs mt-1 text-red-500">
                      {errors.patientPhone}
                    </span>
                  ) : null}
                </div>
                {/* Dental Practice */}
                <div className="flex flex-col">
                  <div className="border rounded-[1.2rem] overflow-hidden flex flex-col">
                    <div className="flex">
                      <div className="px-[1.3rem] py-[1.35rem] border-r rounded-tl-lg rounded-bl-lg bg-[#F2F2F2]">
                        <Image
                          src="/icons/form/practice.svg"
                          alt="dental"
                          width={25}
                          height={25}
                          className="object-contain"
                        />
                      </div>
                      <input
                        type="text"
                        name="dentalPractice"
                        placeholder="Practice Name"
                        className="border-none outline-none w-full px-[2.6rem] text-[1.4rem] font-custom"
                        value={values.dentalPractice}
                        onChange={(e) =>
                          setFieldValue("dentalPractice", e.target.value)
                        }
                      />
                    </div>
                  </div>
                  {errors.dentalPractice && touched.dentalPractice ? (
                    <span className="text-xs mt-1 text-red-500">
                      {errors.dentalPractice}
                    </span>
                  ) : null}
                </div>
                {/* Services */}
                <div className="flex flex-col">
                  <div className="border rounded-[1.2rem] overflow-hidden flex flex-col">
                    <div className="flex">
                      <div className="px-[1.3rem] py-[1.35rem] border-r rounded-tl-lg rounded-bl-lg bg-[#F2F2F2]">
                        <Image
                          src="/icons/form/service.svg"
                          alt="service"
                          width={25}
                          height={25}
                          className="object-contain"
                        />
                      </div>
                      <select
                        name="patientService"
                        className="border-none outline-none w-full px-[2.6rem] text-[1.4rem] font-custom"
                        value={values.patientService}
                        onChange={(e) =>
                          setFieldValue("patientService", e.target.value)
                        }
                      >
                        <option value="">Select Services</option>
                        <option value="Insurance Claims Processing">
                          Insurance Claims Processing
                        </option>
                        <option value="Patient Billing">Patient Billing</option>
                        <option value="Insurance Verification">
                          Insurance Verification
                        </option>
                      </select>
                    </div>
                  </div>
                  {errors.patientService && touched.patientService ? (
                    <span className="text-xs mt-1 text-red-500">
                      {errors.patientService}
                    </span>
                  ) : null}
                </div>
              </div>
              <button
                type="submit"
                className="w-full mt-[2.1rem] bg-[#AF7D44] text-white text-[2.238rem] leading-[4.221rem] font-customNormal py-[1.3rem] rounded-[1.05rem]"
                disabled={isSubmitting}
              >
                Submit
              </button>
            </Form>
            {/* {isModalOpen && (
              <>
                <AppointmentModal
                  isModalOpen={isModalOpen}
                  setIsModalOpen={setIsModalOpen}
                  handleFormSubmit={handleFormSubmit}
                  formValues={formValues}
                  setFormValues={setFormValues}
                  setDateErrors={setDateErrors}
                  dateError={dateError}
                  minDate={minDate}
                  isSubmitting={isSubmitting}
                  bookingSubmitting={bookingSubmitting}
                  setBookingSubmitting={setBookingSubmitting}
                />
              </>
            )} */}
          </>
        )}
      </Formik>
    </>
  );
};

export default HeroForm;
