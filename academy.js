import {ACADEMY_DEFAULTS} from "./academy-rules.js";

const settings={...ACADEMY_DEFAULTS};

const money=value=>value==null?"Fees to be announced":new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:0}).format(value);
const platform=value=>({google_meet:"Google Meet",zoom:"Zoom"})[value]||value;
document.querySelectorAll("[data-academy-languages]").forEach(node=>node.textContent=settings.teaching_languages.join(" · "));
document.querySelectorAll("[data-academy-platforms]").forEach(node=>node.textContent=settings.meeting_platforms.map(platform).join(" · "));
document.querySelector("[data-group-fee]").textContent=money(settings.group_course_fee);
document.querySelector("[data-private-fee]").textContent=money(settings.private_session_fee);
if(settings.maximum_group_capacity!=null){document.querySelector("[data-capacity-row]").hidden=false;document.querySelector("[data-group-capacity]").textContent=String(settings.maximum_group_capacity);}
document.querySelectorAll("[data-booking-status]").forEach(node=>node.textContent=settings.booking_enabled&&settings.payment_enabled?"Booking workflow configured":"Bookings opening soon");
document.querySelectorAll("[data-year]").forEach(node=>node.textContent=new Date().getFullYear());
document.querySelector("#menu-toggle")?.addEventListener("click",event=>{const menu=document.querySelector("#primary-nav"),open=menu.classList.toggle("open");event.currentTarget.setAttribute("aria-expanded",String(open));});
document.addEventListener("keydown",event=>{if(event.key!=="Escape")return;const menu=document.querySelector("#primary-nav"),toggle=document.querySelector("#menu-toggle");if(!menu?.classList.contains("open"))return;menu.classList.remove("open");toggle?.setAttribute("aria-expanded","false");toggle?.focus();});
