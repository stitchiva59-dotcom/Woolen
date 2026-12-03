export const ACADEMY_DEFAULTS=Object.freeze({
  teaching_languages:["Bengali","Hindi"],class_formats:["group","one_to_one"],meeting_platforms:["google_meet","zoom"],currency:"INR",
  group_course_fee:null,private_session_fee:null,maximum_group_capacity:null,pricing_status:"draft",capacity_status:"draft",
  booking_enabled:false,payment_enabled:false,booking_workflow_status:"disabled",default_duration_minutes:null
});

const positive=value=>value!=null&&Number.isFinite(Number(value))&&Number(value)>0;
export function validateAcademySettings(settings,{approval=false}={}){
  const errors=[];
  for(const field of ["group_course_fee","private_session_fee"]){if(settings[field]!=null&&!positive(settings[field]))errors.push(`${field} must be greater than zero or left blank.`);}
  if(settings.maximum_group_capacity!=null&&(!Number.isInteger(Number(settings.maximum_group_capacity))||Number(settings.maximum_group_capacity)<=0))errors.push("maximum_group_capacity must be a positive whole number or left blank.");
  if(settings.default_duration_minutes!=null&&(!Number.isInteger(Number(settings.default_duration_minutes))||Number(settings.default_duration_minutes)<15||Number(settings.default_duration_minutes)>480))errors.push("Class duration must be between 15 and 480 minutes or left blank.");
  if(!settings.teaching_languages?.length)errors.push("Select at least one teaching language.");
  if(!settings.meeting_platforms?.length)errors.push("Select at least one meeting platform.");
  if(approval&&(!positive(settings.group_course_fee)||!positive(settings.private_session_fee)))errors.push("Both fees are required before pricing approval.");
  if(approval&&!positive(settings.maximum_group_capacity))errors.push("Group capacity is required before capacity approval.");
  return errors;
}

export function academyBookingReadiness(settings,course,schedules=[]){
  const blockers=[];
  if(course.publication_status!=="published")blockers.push("Publish the course.");
  if(settings.pricing_status!=="approved")blockers.push("Approve pricing.");
  const fee=course.class_format==="group"?settings.group_course_fee:settings.private_session_fee;
  if(!positive(fee))blockers.push("Set a positive approved fee.");
  if(!schedules.some(item=>item.approval_status==="approved"))blockers.push("Approve at least one schedule.");
  if(course.class_format==="group"&&(settings.capacity_status!=="approved"||!positive(settings.maximum_group_capacity)))blockers.push("Set and approve a positive group capacity.");
  if(settings.booking_workflow_status!=="operational"||!settings.payment_enabled)blockers.push("Activate an approved booking and payment workflow.");
  if(!settings.booking_enabled)blockers.push("Explicitly enable Academy bookings.");
  return {ready:blockers.length===0,blockers};
}

export const ACADEMY_PREVIEW_COURSES=Object.freeze([
  Object.freeze({id:"group-foundations-preview",format:"group",title:"Live Group Crochet Classes"}),
  Object.freeze({id:"private-coaching-preview",format:"one_to_one",title:"One-to-One Crochet Coaching"})
]);

export function coursesForFormat(format){return ACADEMY_PREVIEW_COURSES.filter(course=>course.format===format);}

export function validateStudentBooking(values,{scheduleAvailable=false}={}){
  const errors={};
  if(!String(values.student_name||"").trim()||String(values.student_name).trim().length<2)errors.student_name="Enter the student's name.";
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(values.email||"").trim()))errors.email="Enter a valid email address.";
  if(!/^\+?[0-9][0-9\s()-]{7,19}$/.test(String(values.phone||"").trim()))errors.phone="Enter a valid phone number.";
  if(!["Bengali","Hindi"].includes(values.language))errors.language="Choose Bengali or Hindi.";
  if(!["group","one_to_one"].includes(values.format))errors.format="Choose group or one-to-one coaching.";
  const course=ACADEMY_PREVIEW_COURSES.find(item=>item.id===values.course_id);
  if(!course||course.format!==values.format)errors.course_id="Choose a course matching the coaching format.";
  if(!values.preferred_datetime||Number.isNaN(Date.parse(values.preferred_datetime)))errors.preferred_datetime="Choose a preferred date and time for this preview.";
  if(!scheduleAvailable)errors.schedule="No approved class schedule is available yet.";
  return errors;
}

export function previewBookingResult(){return Object.freeze({accepted:false,persisted:false,paid:false,confirmed:false,message:"Preview only — no booking was submitted, stored, paid, or confirmed."});}
