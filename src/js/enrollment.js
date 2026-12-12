
import { ItemService } from "./services/item-service.js";

const formatMoney = (value) => {
  const amount = Number(value);
  return `$${Number.isInteger(amount) ? amount : amount.toFixed(2)}`;
};

class EnrollmentPage {
  constructor(root) {
    this.root = root;
    this.form = root.querySelector(".enrollment-form");
    this.summary = root.querySelector(".order-summary");
    this.submitButton = this.form.querySelector(
      'button[type="submit"]'
    );
    this.service = new ItemService();

    this.courseId = new window.URLSearchParams(
      window.location.search
    ).get("id") || "2";

    this.course = null;

    this.status = document.createElement("p");
    this.status.className = "enrollment-form__status";
    this.status.setAttribute("role", "status");
    this.status.setAttribute("aria-live", "polite");

    this.form.querySelector(
      ".enrollment-form__confirmation"
    ).append(this.status);

    this.submitButton.disabled = true;

    this.form.addEventListener("submit", (event) => {
      this.submit(event);
    });

    this.form.querySelectorAll(
      'input[name="paymentPlan"]'
    ).forEach((radio) => {
      radio.addEventListener("change", () => {
        this.updatePayment();
      });
    });
  }

  setStatus(message, isError = false) {
    this.status.textContent = message;
    this.status.classList.toggle("is-error", isError);
  }

  updateSummaryField(label, value) {
    const rows = this.summary.querySelectorAll(
      ".order-summary__details > div"
    );

    rows.forEach((row) => {
      const dt = row.querySelector("dt");

      if (dt?.textContent.trim() === label) {
        row.querySelector("dd").textContent = value;
      }
    });
  }

  getPayment() {
    const totalCents = Math.round(
      Number(this.course.price) * 100
    );

    const firstCents = Math.ceil(totalCents / 3);
    const lastCents = totalCents - firstCents * 2;

    const plan = this.form.querySelector(
      'input[name="paymentPlan"]:checked'
    )?.value || "full";

    return {
      plan,
      dueToday: (
        plan === "installments" ? firstCents : totalCents
      ) / 100,
      installments: [
        firstCents,
        firstCents,
        lastCents
      ].map((cents) => cents / 100)
    };
  }

  updatePayment() {
    if (!this.course) return;

    const total = Number(this.course.price);
    const { plan, dueToday, installments } = this.getPayment();

    const fullLabel = this.form.querySelector(
      '.payment-option input[value="full"] + span > span'
    );

    const installmentsLabel = this.form.querySelector(
      '.payment-option input[value="installments"] + span > span'
    );

    fullLabel.textContent = `${formatMoney(total)} today`;

    installmentsLabel.textContent =
      `${installments.map(formatMoney).join(" + ")}, ` +
      `total ${formatMoney(total)}`;

    this.summary.querySelector(
      ".order-summary__price dd"
    ).textContent = formatMoney(dueToday);

    const summaryNote = this.summary.querySelectorAll(
      ":scope > p"
    )[2];

    summaryNote.textContent = plan === "full"
      ? "One payment. No payment is collected on this demo site."
      : "Three installments. No payment is collected on this demo site.";
  }

  render(course, instructor) {
    this.root.querySelector(
      "#enrollment-title"
    ).textContent = `Enroll in ${course.title}`;

    const courseLink = this.root.querySelector(
      '.breadcrumbs a[href="course-details.html"]'
    );

    courseLink.textContent = course.title;
    courseLink.href =
      `course-details.html#/item/${encodeURIComponent(course.id)}`;

    this.summary.querySelector(
      "#order-summary-title"
    ).textContent = course.title;

    this.summary.querySelectorAll(
      ":scope > p"
    )[1].textContent =
      `Taught by ${instructor?.name || "Course instructor"}`;

    const dateElement = this.summary.querySelector("time");

    if (course.startDate) {
      dateElement.dateTime = course.startDate;

      dateElement.textContent = new Date(
        `${course.startDate}T12:00:00`
      ).toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric"
      });
    } else {
      dateElement.removeAttribute("datetime");
      dateElement.textContent = "To be announced";
    }

    this.updateSummaryField(
      "Duration",
      `${course.durationWeeks} weeks`
    );

    this.updateSummaryField(
      "Seats left",
      String(course.seatsLeft ?? "To be announced")
    );

    document.title = `IT School | Enroll in ${course.title}`;

    this.updatePayment();
  }

  async submit(event) {
    event.preventDefault();

    if (!this.course || !this.form.reportValidity()) return;

    const data = new window.FormData(this.form);

    const fullName = String(
      data.get("fullName") || ""
    ).trim();

    const phone = String(
      data.get("phone") || ""
    ).trim();

    const yearsExperience = Number(
      data.get("yearsExperience")
    );

    if (
      fullName.length < 2 ||
      !Number.isInteger(yearsExperience) ||
      yearsExperience < 0
    ) {
      this.setStatus(
        "Please check your name and years of experience.",
        true
      );
      return;
    }

    const payment = this.getPayment();

    const enrollment = {
      courseId: this.course.id,
      fullName,
      email: String(data.get("email") || "").trim(),
      phone,
      experienceLevel: String(
        data.get("experienceLevel") || ""
      ),
      yearsExperience,
      paymentPlan: payment.plan,
      totalPrice: Number(this.course.price),
      dueToday: payment.dueToday,
      termsAccepted: data.get("termsAccepted") === "on",
      submittedAt: new Date().toISOString()
    };

    this.submitButton.disabled = true;
    this.setStatus("Submitting enrollment request...");

    try {
      await this.service.createEnrollment(enrollment);

      this.setStatus(
        "Demo enrollment saved. No payment was taken and no email was sent."
      );

      this.form.reset();
      this.updatePayment();
    } catch (error) {
      console.error("Enrollment submission failed:", error);

      this.setStatus(
        "Could not submit the request. Check that json-server is running and try again.",
        true
      );
    } finally {
      this.submitButton.disabled = false;
    }
  }

  async init() {
    this.setStatus("Loading course information...");

    try {
      const [course, instructors] = await Promise.all([
        this.service.getItem(this.courseId),
        this.service.getInstructors()
      ]);

      this.course = course;

      const instructor = instructors.find(
        (item) =>
          String(item.id) === String(course.instructorId)
      );

      this.render(course, instructor);
      this.setStatus("");
      this.submitButton.disabled = false;
    } catch (error) {
      console.error("Enrollment page load failed:", error);

      this.setStatus(
        "Unable to load the course. Check json-server or the course ID.",
        true
      );
    }
  }
}

const root = document.querySelector(".enrollment-page");

if (root) {
  new EnrollmentPage(root).init();
}
