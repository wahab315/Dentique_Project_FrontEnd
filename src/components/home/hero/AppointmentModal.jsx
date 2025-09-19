import Image from "next/image";
import "react-calendar/dist/Calendar.css";
import Calendar from "react-calendar";

function AppointmentModal({
  isModalOpen,
  setIsModalOpen,
  handleFormSubmit,
  formValues,
  setFormValues,
  setDateErrors,
  dateError,
  minDate,
  bookingSubmitting,
  setBookingSubmitting,
}) {
  const times = [
    "10:00 AM",
    "10:30 AM",
    "11:00 AM",
    "11:30 AM",
    "12:00 PM",
    "12:30 PM",
    "01:00 PM",
    "01:30 PM",
    "02:00 PM",
    "02:30 PM",
    "03:00 PM",
    "03:30 PM",
    "04:00 PM",
    "04:30 PM",
  ];

  return (
    <div className="fixed inset-0 bg-[#222222B2] flex items-center justify-center z-50">
      <div className="min-h-[631px] rounded-2xl flex bg-[white] w-fit">
        <div
          isOpen={isModalOpen}
          onRequestClose={() => setIsModalOpen(false)}
          className="flex gap-5 items-center-400 justify-center max-w-[1200px] px-2 py-8 sm:px-6 sm:py-6 relative w-fit"
          style={{
            background:
              "linear-gradient(89.03deg, rgba(175, 125, 68, 0.5) 9%, rgba(175, 125, 68, 0) 20.22%)",
          }}
        >
          <Image
            src="/imgs/appointmentmodal.png"
            alt="Appointment background"
            width={552}
            height={623}
            className="object-contain xl:block hidden w-[30%]"
          />
          <div className="flex flex-col gap-2 items-center lg:w-[60%] max-w-[802px] xl:w-auto lg:min-w-[730px]">
            <h2 className="leading-tight text-[18px] sm:text-[24px] font-bold text-center xl:w-auto w-full">
              Thank you for your interest! 👋
            </h2>
            <p className="leading-tight text-xs sm:text-[16px] max-w-[600px] text-[#757575] text-center sm:pt-2 sm:pb-6 xl:w-auto w-full">
              To take the next step, simply schedule a meeting with us so we can
              discuss your needs and explore how our services can help.
            </p>
            <div className="flex flex-col gap-3 w-full p-5 md:py-11 md:px-12 rounded-lg bg-[#E0E0E0] lg:min-w-[730px]">
              <div className="flex sm:justify-between sm:flex-row flex-col gap-3 w-full">
                {/* Appointment Date */}
                <Calendar
                  selected={formValues?.patientAppointmentDate}
                  onChange={(date) => {
                    setFormValues({
                      ...formValues,
                      patientAppointmentDate: date,
                      patientAppointmentTime: "",
                    });
                    setDateErrors(false);
                  }}
                  placeholderText="Appointment Date"
                  minDate={minDate}
                  tileDisabled={({ date }) => {
                    const day = date.getDay();
                    // Disable Saturdays (6) and Sundays (0)
                    return day === 0 || day === 6;
                  }}
                />

                {/* Appointment Time */}
                <div className="grid grid-cols-3 gap-2">
                  {times.map((time, key) => (
                    <button
                      key={key}
                      className={` border-[#2A2A2A99] border rounded-md whitespace-nowrap p-2 sm:px-4 sm:tsxt-base text-xs flex items-center font ${
                        formValues?.patientAppointmentTime === time
                          ? "bg-[#af7d44] text-white"
                          : "bg-white"
                      }`}
                      onClick={() => {
                        if (!formValues?.patientAppointmentDate) {
                          setDateErrors("Please select a date first.");
                          return;
                        }
                        setFormValues({
                          ...formValues,
                          patientAppointmentTime: time,
                        });
                      }}
                    >
                      {time}
                    </button>
                  ))}
                </div>
              </div>
              {dateError ? (
                <span className="text-xs mt-1 text-red-500 w-full sm:w-[90%]">
                  {dateError}
                </span>
              ) : null}
              <div className="flex mt-5 pt-5 border-t border-[#BDBDBD] gap-3 w-full">
                <button
                  onClick={() => {
                    if (bookingSubmitting) {
                      setIsModalOpen(false);
                    } else {
                      handleFormSubmit(formValues, false);
                    }
                  }}
                  className="w-full py-4 border text-white rounded-lg flex items-center justify-center sm:text-xl bg-[#333333]"
                  disabled={bookingSubmitting}
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    if (
                      formValues?.patientAppointmentDate &&
                      formValues?.patientAppointmentTime
                    ) {
                      setBookingSubmitting(true);
                      handleFormSubmit(formValues, true);
                    } else {
                      setDateErrors(
                        "Date and Time are required for appointment.",
                      );
                    }
                  }}
                  className="w-full py-4 bg-[#AF7D44] text-white rounded-lg sm:text-xl flex items-center justify-center"
                  disabled={bookingSubmitting}
                >
                  {bookingSubmitting ? (
                    <div role="status">
                      <svg
                        aria-hidden="true"
                        class="w-8 h-8 text-[#e2a560] animate-spin  fill-white"
                        viewBox="0 0 100 101"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z"
                          fill="currentColor"
                        />
                        <path
                          d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z"
                          fill="currentFill"
                        />
                      </svg>
                      <span class="sr-only">Loading...</span>
                    </div>
                  ) : (
                    "Submit"
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AppointmentModal;
