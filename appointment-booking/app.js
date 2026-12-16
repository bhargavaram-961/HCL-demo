var appointmentForm = document.getElementById("appointment-form");
var resultList = document.getElementById("result-list");
var storageKey = "collegeClinicAppointments";

function showResult(statusCode, statusName, title, detail) {
  // Keep the most recent response at the top of the results list.
  var emptyState = resultList.querySelector(".empty-state");
  if (emptyState) {
    emptyState.remove();
  }

  var card = document.createElement("article");
  var status = document.createElement("span");
  var resultTitle = document.createElement("h3");
  var resultDetail = document.createElement("p");

  card.className = "result-card";
  status.className = "status status-" + statusName;
  status.textContent = statusCode;
  resultTitle.className = "result-title";
  resultTitle.textContent = title;
  resultDetail.className = "result-detail";
  resultDetail.textContent = detail;

  card.appendChild(status);
  card.appendChild(resultTitle);
  card.appendChild(resultDetail);
  resultList.prepend(card);
}

appointmentForm.addEventListener("submit", function (event) {
  event.preventDefault();

  var patientName = document.getElementById("patient-name").value.trim();
  var phone = document.getElementById("phone").value.trim();
  var doctor = document.getElementById("doctor").value;
  var timeSlot = document.getElementById("time-slot").value;

  // Missing fields and a phone number that is not exactly 10 digits are invalid.
  if (!patientName || !doctor || !timeSlot || !/^\d{10}$/.test(phone)) {
    var detail = "Enter all details. Phone number must contain exactly 10 digits.";
    showResult("400 Bad Request", "bad-request", "Check your details", detail);
    return;
  }

  var appointments = JSON.parse(localStorage.getItem(storageKey) || "[]");

  // A doctor can have only one appointment for a particular time slot.
  for (var i = 0; i < appointments.length; i++) {
    if (appointments[i].doctor === doctor && appointments[i].timeSlot === timeSlot) {
      showResult(
        "409 Conflict",
        "conflict",
        "Slot not available",
        timeSlot + " is already booked with " + doctor + ". Pick another slot."
      );
      return;
    }
  }

  var appointmentNumber = Number(localStorage.getItem("collegeClinicAppointmentNumber") || "1000") + 1;
  var appointment = {
    id: "APT" + appointmentNumber,
    patientName: patientName,
    phone: phone,
    doctor: doctor,
    timeSlot: timeSlot
  };

  appointments.push(appointment);
  localStorage.setItem(storageKey, JSON.stringify(appointments));
  localStorage.setItem("collegeClinicAppointmentNumber", String(appointmentNumber));

  showResult(
    "201 Created",
    "created",
    "Appointment successfully booked",
    "ID " + appointment.id + " · " + appointment.doctor + " · " + appointment.timeSlot
  );
  appointmentForm.reset();
});
