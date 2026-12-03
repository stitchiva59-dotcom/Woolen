import {coursesForFormat,validateStudentBooking,previewBookingResult} from "./academy-rules.js";

const form=document.querySelector("#academy-booking-preview"),status=document.querySelector("#booking-preview-status"),courseSelect=form.elements.course_id;
function selectedFormat(){return form.querySelector('[name="format"]:checked')?.value||"";}
function renderCourses(){const courses=coursesForFormat(selectedFormat());courseSelect.innerHTML='<option value="">Select preview course</option>'+courses.map(course=>`<option value="${course.id}">${course.title}</option>`).join("");}
function values(){const data=new FormData(form);return Object.fromEntries(data.entries());}
function clearErrors(){form.querySelectorAll(".field-error").forEach(node=>node.textContent="");form.querySelectorAll("[aria-invalid]").forEach(node=>node.removeAttribute("aria-invalid"));}
function showErrors(errors){clearErrors();for(const [field,message] of Object.entries(errors)){const node=document.querySelector(`#error-${field}`);if(node)node.textContent=message;const input=form.elements[field];if(input?.setAttribute)input.setAttribute("aria-invalid","true");}status.textContent=previewBookingResult().message;status.classList.add("error");}
form.addEventListener("change",event=>{if(event.target.name==="format"){renderCourses();document.querySelector("#error-course_id").textContent="";}});
form.addEventListener("submit",event=>{event.preventDefault();const errors=validateStudentBooking(values(),{scheduleAvailable:false});showErrors(errors);if(!Object.keys(errors).length){status.textContent=previewBookingResult().message;}});
const requested=new URLSearchParams(location.search).get("format");
if(["group","one_to_one"].includes(requested)){const radio=form.querySelector(`[name="format"][value="${requested}"]`);if(radio)radio.checked=true;}
renderCourses();
document.querySelectorAll("[data-year]").forEach(node=>node.textContent=new Date().getFullYear());
document.querySelector("#menu-toggle")?.addEventListener("click",event=>{const menu=document.querySelector("#primary-nav"),open=menu.classList.toggle("open");event.currentTarget.setAttribute("aria-expanded",String(open));});
