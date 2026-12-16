export const categories = ["Electrical", "Plumbing", "AC & Appliances", "Cleaning", "Carpentry", "Painting", "Pest Control"];

export const timeSlots = [
  { label: "09:00 AM - 11:00 AM", start: 9 },
  { label: "11:00 AM - 01:00 PM", start: 11 },
  { label: "02:00 PM - 04:00 PM", start: 14 },
  { label: "04:00 PM - 06:00 PM", start: 16 },
  { label: "06:00 PM - 08:00 PM", start: 18 },
];

// Prices are starting visit charges in PKR
export const services = [
  { id: "wiring", category: "Electrical", title: "Wiring and Switch Repair", provider: "Ahmed Electric Works", area: "Latifabad", experience: 8, rating: 4.8, reviewCount: 64, jobsDone: 212, price: 800, description: "Fault finding, switchboard repair, fan and light installation." },
  { id: "ups", category: "Electrical", title: "UPS and Solar Setup", provider: "Bright Power Services", area: "Qasimabad", experience: 6, rating: 4.6, reviewCount: 38, jobsDone: 121, price: 1500, description: "UPS installation, battery check and basic solar wiring." },
  { id: "fitting", category: "Electrical", title: "Fan and Light Fitting", provider: "Noor Electric House", area: "Cantonment", experience: 10, rating: 4.7, reviewCount: 52, jobsDone: 176, price: 600, description: "Ceiling fans, tube lights, chandeliers and bracket light installation." },
  { id: "leak", category: "Plumbing", title: "Leak and Pipe Repair", provider: "Rafiq Plumbing", area: "Saddar", experience: 12, rating: 4.7, reviewCount: 71, jobsDone: 260, price: 700, description: "Leaking taps, broken pipes and blocked drains." },
  { id: "motor", category: "Plumbing", title: "Water Motor Service", provider: "City Pump Care", area: "Latifabad", experience: 9, rating: 4.5, reviewCount: 44, jobsDone: 150, price: 1000, description: "Motor repair, installation and tank connection." },
  { id: "geyser", category: "Plumbing", title: "Geyser Installation and Repair", provider: "Hot Water Solutions", area: "Qasimabad", experience: 9, rating: 4.6, reviewCount: 36, jobsDone: 98, price: 1500, description: "Gas and electric geyser installation, thermostat and burner repair." },
  { id: "bathroom", category: "Plumbing", title: "Bathroom Fitting and Sanitary Work", provider: "Al-Madina Sanitary Works", area: "Hirabad", experience: 14, rating: 4.5, reviewCount: 41, jobsDone: 134, price: 1800, description: "Commode, basin and shower fitting, flush tank repair and fixture changes." },
  { id: "ac", category: "AC & Appliances", title: "AC Service and Gas Refill", provider: "CoolFix Technicians", area: "Qasimabad", experience: 7, rating: 4.9, reviewCount: 96, jobsDone: 340, price: 2000, description: "Deep service, gas refill and cooling problems." },
  { id: "split", category: "AC & Appliances", title: "New Split AC Installation", provider: "Arctic Install Pros", area: "Latifabad", experience: 8, rating: 4.8, reviewCount: 47, jobsDone: 129, price: 3000, description: "Indoor and outdoor unit fitting, copper piping, stand and drain setup." },
  { id: "fridge", category: "AC & Appliances", title: "Fridge and Washing Machine", provider: "HomeTech Repairs", area: "Hirabad", experience: 10, rating: 4.4, reviewCount: 58, jobsDone: 205, price: 1200, description: "On-site repair of fridges, freezers and washing machines." },
  { id: "deep", category: "Cleaning", title: "Home Deep Cleaning", provider: "SafaiPro Team", area: "Citizen Colony", experience: 5, rating: 4.7, reviewCount: 62, jobsDone: 187, price: 3500, description: "Full cleaning of rooms, kitchen and washrooms." },
  { id: "sofa", category: "Cleaning", title: "Sofa and Carpet Cleaning", provider: "Fresh Home Cleaners", area: "Citizen Colony", experience: 6, rating: 4.6, reviewCount: 45, jobsDone: 142, price: 2500, description: "Machine shampoo cleaning for sofas, carpets, rugs and mattresses." },
  { id: "tank", category: "Cleaning", title: "Water Tank Cleaning", provider: "ClearTank Services", area: "Saddar", experience: 4, rating: 4.3, reviewCount: 33, jobsDone: 110, price: 1800, description: "Underground and overhead tank cleaning." },
  { id: "furniture", category: "Carpentry", title: "Furniture and Door Repair", provider: "Ustad Karim Woodworks", area: "Hirabad", experience: 15, rating: 4.8, reviewCount: 69, jobsDone: 228, price: 900, description: "Doors, locks, cabinets and furniture repair." },
  { id: "wardrobe", category: "Carpentry", title: "Custom Wardrobe and Cabinets", provider: "Al-Noor Carpenters", area: "Qasimabad", experience: 12, rating: 4.7, reviewCount: 39, jobsDone: 87, price: 2500, description: "Made-to-measure wardrobes, kitchen cabinets and shelving." },
  { id: "paint", category: "Painting", title: "Room Painting", provider: "NeatCoat Painters", area: "Latifabad", experience: 11, rating: 4.6, reviewCount: 55, jobsDone: 164, price: 4000, description: "Interior painting with surface preparation." },
  { id: "exterior", category: "Painting", title: "Exterior Wall Painting", provider: "Rang Mahal Painters", area: "Saddar", experience: 13, rating: 4.5, reviewCount: 31, jobsDone: 76, price: 6000, description: "Weather-proof exterior painting with scaffolding and wall treatment." },
  { id: "termite", category: "Pest Control", title: "Termite Treatment", provider: "SafeHome Pest Control", area: "Latifabad", experience: 9, rating: 4.8, reviewCount: 43, jobsDone: 118, price: 4500, description: "Drill-and-treat termite control for floors, walls and wooden fittings." },
  { id: "pest", category: "Pest Control", title: "Cockroach and Mosquito Spray", provider: "BugOut Services", area: "Qasimabad", experience: 5, rating: 4.4, reviewCount: 29, jobsDone: 94, price: 2000, description: "Safe spraying for cockroaches, ants, mosquitoes and flies." },
];

export const getService = (id) => services.find((s) => s.id === id);
export const formatPrice = (n) => `Rs. ${n.toLocaleString("en-PK")}`;
export const today = () => new Date().toLocaleDateString("en-CA"); // YYYY-MM-DD, local time
export const getStatus = (b) => {
  if (b.status !== "Upcoming") return b.status;
  return b.date < today() ? "Completed" : "Upcoming";
};

export const categoryDetails = {
  Electrical: { includes: ["Fault inspection", "Repair or fitting labour", "Safety check after work"], excludes: ["Wires, switches and other parts", "Wapda meter work"] },
  Plumbing: { includes: ["Leak or fault inspection", "Repair labour", "Water flow test"], excludes: ["Pipes, taps and fittings", "Wall or floor rebuilding"] },
  "AC & Appliances": { includes: ["Diagnosis", "Basic cleaning and service", "Performance test"], excludes: ["Spare parts", "Workshop repairs"] },
  Cleaning: { includes: ["Trained cleaning team", "Cleaning tools and chemicals", "Final inspection with customer"], excludes: ["Pest control", "Moving heavy furniture"] },
  Carpentry: { includes: ["On-site measurement", "Repair labour", "Lock and hinge alignment"], excludes: ["Wood and hardware", "New furniture making"] },
  Painting: { includes: ["Surface preparation", "Two coats of paint", "Area covering and clean-up"], excludes: ["Paint material", "Major plaster repair"] },
  "Pest Control": { includes: ["Inspection of affected areas", "Low-odour treatment", "Follow-up advice"], excludes: ["Structural repairs", "Moving furniture and appliances"] },
};

// Recent customer reviews: [name, area, stars, comment, month]
const reviewData = {
  wiring: [
    ["Hira A.", "Latifabad", 5, "Found the short circuit in our kitchen within half an hour. Neat work and he cleaned up after.", "Dec 2026"],
    ["Usman R.", "Qasimabad", 5, "Replaced three old switchboards. Reached on time and the charges matched what was told at booking.", "Nov 2026"],
    ["Farah N.", "Hirabad", 4, "Good work overall. Took a little longer than expected but the wiring looks tidy.", "Nov 2026"],
    ["Imran S.", "Saddar", 5, "Very polite and explained the fault before touching anything. Will book again.", "Oct 2026"],
  ],
  ups: [
    ["Zubair H.", "Qasimabad", 5, "Installed our UPS and checked every battery connection. Backup time has improved a lot.", "Dec 2026"],
    ["Maryam L.", "Latifabad", 4, "Solar wiring was done cleanly. He was 20 minutes late but called ahead to inform me.", "Nov 2026"],
    ["Adnan P.", "Citizen Colony", 5, "Honest advice. He said our old battery was fine and only replaced the cable.", "Nov 2026"],
    ["Rabia Q.", "Saddar", 4, "Careful with the load calculation. Price was fair.", "Oct 2026"],
  ],
  fitting: [
    ["Faisal M.", "Cantonment", 5, "Fitted four ceiling fans in one visit. All balanced, no wobble at all.", "Dec 2026"],
    ["Kiran B.", "Latifabad", 5, "Chandelier installation was done very carefully. Clean and quick.", "Nov 2026"],
    ["Shahid J.", "Hirabad", 4, "Good service. He brought his own ladder and tools.", "Oct 2026"],
    ["Nimra F.", "Qasimabad", 5, "Arrived exactly in the booked slot. Neat finishing around the ceiling.", "Oct 2026"],
  ],
  leak: [
    ["Danish W.", "Saddar", 5, "Fixed a leaking pipe behind the wash basin without breaking the tiles. Very skilled.", "Dec 2026"],
    ["Saima Z.", "Latifabad", 5, "The drain was blocked for days. Cleared in under an hour and he tested the flow before leaving.", "Nov 2026"],
    ["Owais G.", "Hirabad", 4, "Fair price. He suggested changing one old tap and did not push for anything more.", "Nov 2026"],
    ["Mehwish D.", "Citizen Colony", 5, "Came the same evening for an urgent leak. Really helpful.", "Oct 2026"],
  ],
  motor: [
    ["Talha C.", "Latifabad", 5, "The motor was not pulling water. He found a worn seal and changed it on the spot.", "Dec 2026"],
    ["Sobia K.", "Qasimabad", 4, "New motor installed and tank connected properly. Slightly late but he informed me.", "Nov 2026"],
    ["Arif N.", "Saddar", 4, "Good knowledge of pumps. Explained how to maintain the motor.", "Oct 2026"],
    ["Hina R.", "Hirabad", 5, "Quick diagnosis and fair rate. Water pressure is back to normal.", "Oct 2026"],
  ],
  geyser: [
    ["Waqas A.", "Qasimabad", 5, "Installed our gas geyser and checked all pipe joints for safety. Felt confident about it.", "Dec 2026"],
    ["Bushra T.", "Latifabad", 4, "The pilot light kept going off. He repaired the burner and it has worked fine since.", "Nov 2026"],
    ["Naveed S.", "Saddar", 5, "Professional work and he explained gas safety clearly. Recommended.", "Nov 2026"],
    ["Rubina H.", "Cantonment", 4, "Reasonable price. The job took about two hours in total.", "Oct 2026"],
  ],
  bathroom: [
    ["Yasir M.", "Hirabad", 5, "Changed our commode and basin in one day. Clean fitting and no leakage.", "Dec 2026"],
    ["Sidra F.", "Latifabad", 4, "Good finishing. Some dust was left but they cleaned it when I pointed it out.", "Nov 2026"],
    ["Moin U.", "Saddar", 4, "Flush tank repaired properly. Price was as told.", "Oct 2026"],
    ["Aneela P.", "Citizen Colony", 5, "Experienced team. The shower mixer was replaced very neatly.", "Oct 2026"],
  ],
  ac: [
    ["Rizwan Q.", "Qasimabad", 5, "Best AC service we have had. Cooling is much better and he checked the gas pressure.", "Dec 2026"],
    ["Tahira B.", "Latifabad", 5, "Arrived on time with a proper cleaning kit. No water spilled on the floor.", "Dec 2026"],
    ["Junaid E.", "Cantonment", 5, "Gas refill was done only after he found the leak. Honest technician.", "Nov 2026"],
    ["Lubna V.", "Saddar", 4, "Very good service. Booking was easy and the visit was prompt.", "Oct 2026"],
  ],
  split: [
    ["Asad L.", "Latifabad", 5, "Installed two split ACs neatly. Pipes are hidden and the drain line is perfect.", "Dec 2026"],
    ["Zainab J.", "Qasimabad", 5, "The team was careful with the walls and cleaned up completely.", "Nov 2026"],
    ["Hamza I.", "Cantonment", 5, "They vacuumed the lines before opening the gas. Proper installation.", "Oct 2026"],
    ["Shazia X.", "Saddar", 4, "Good work. The outdoor stand and brackets are very strong.", "Oct 2026"],
  ],
  fridge: [
    ["Salman D.", "Hirabad", 5, "Fridge was not cooling. He fixed the fan motor on site and it has worked for weeks.", "Dec 2026"],
    ["Fozia W.", "Citizen Colony", 4, "Washing machine drain problem solved quickly. Parts cost was explained beforehand.", "Nov 2026"],
    ["Kashif O.", "Qasimabad", 3, "The repair was good but he arrived almost an hour late.", "Nov 2026"],
    ["Nadia G.", "Latifabad", 5, "Knowledgeable technician and reasonable charges.", "Oct 2026"],
  ],
  deep: [
    ["Rehana Y.", "Citizen Colony", 5, "A team of four finished our three bedroom house in one day. The kitchen looks brand new.", "Dec 2026"],
    ["Omar Z.", "Latifabad", 5, "Thorough and organised. They brought their own equipment.", "Nov 2026"],
    ["Alina S.", "Qasimabad", 4, "Washrooms were spotless. Windows needed a second pass but they came back and did it.", "Nov 2026"],
    ["Tariq N.", "Hirabad", 5, "Great value for a full house clean before Eid.", "Oct 2026"],
  ],
  sofa: [
    ["Mubashir H.", "Citizen Colony", 5, "The stains on our sofa are gone and it was dry by the evening.", "Dec 2026"],
    ["Erum A.", "Latifabad", 4, "Carpet looks fresh. There was a slight shampoo smell for a few hours.", "Nov 2026"],
    ["Kamran S.", "Qasimabad", 5, "Efficient machines and a polite team.", "Oct 2026"],
    ["Sadia M.", "Hirabad", 5, "Cleaned six sofa seats and two rugs. Very happy with the result.", "Oct 2026"],
  ],
  tank: [
    ["Majid K.", "Saddar", 4, "Underground tank cleaned and disinfected. The water smells fresh now.", "Dec 2026"],
    ["Samina R.", "Citizen Colony", 5, "They showed us the sludge they removed. Honest and hardworking.", "Nov 2026"],
    ["Fahad B.", "Latifabad", 4, "Took longer than planned because of the tank size, but the work was good.", "Oct 2026"],
    ["Ghazala T.", "Qasimabad", 4, "Good service at a fair price.", "Sep 2026"],
  ],
  furniture: [
    ["Aslam P.", "Hirabad", 5, "Ustad Karim repaired our old wooden door that would not close. It looks as good as new.", "Dec 2026"],
    ["Nazia C.", "Saddar", 5, "Fixed cabinet hinges and replaced two locks. Very precise work.", "Nov 2026"],
    ["Rashid F.", "Latifabad", 4, "Experienced carpenter. He quoted honestly for the extra wood.", "Nov 2026"],
    ["Mehreen J.", "Qasimabad", 5, "Reliable and punctual. The dining chairs are sturdy again.", "Oct 2026"],
  ],
  wardrobe: [
    ["Sohail D.", "Qasimabad", 5, "Built a full wall wardrobe exactly to our measurements. The finishing is excellent.", "Dec 2026"],
    ["Anam K.", "Latifabad", 5, "They helped us choose the layout. The drawers slide smoothly.", "Nov 2026"],
    ["Pervaiz T.", "Cantonment", 4, "Good quality work. Delivery took a few days longer than promised.", "Oct 2026"],
    ["Shumaila R.", "Hirabad", 5, "Kitchen cabinets look very neat. A highly skilled team.", "Oct 2026"],
  ],
  paint: [
    ["Zeeshan A.", "Latifabad", 5, "Painted two rooms in two days. Furniture was covered and the edges are sharp.", "Dec 2026"],
    ["Iqra L.", "Qasimabad", 4, "Good colour matching and a smooth finish. The smell faded in a day.", "Nov 2026"],
    ["Babar N.", "Saddar", 5, "Wall preparation was proper, so there is no patchiness. Recommended.", "Nov 2026"],
    ["Rukhsana G.", "Hirabad", 4, "Neat work. A small touch up was needed and they came back the next day.", "Oct 2026"],
  ],
  exterior: [
    ["Ghulam H.", "Saddar", 5, "Repainted the front of our house. It still looks fresh after the summer heat.", "Dec 2026"],
    ["Tanveer S.", "Latifabad", 4, "Good finish. They arranged proper scaffolding.", "Nov 2026"],
    ["Shakeel A.", "Cantonment", 5, "The team was professional and finished before the promised date.", "Oct 2026"],
    ["Parveen B.", "Hirabad", 4, "Fair price for a large wall area.", "Oct 2026"],
  ],
  termite: [
    ["Asif R.", "Latifabad", 5, "Termites in our wardrobe and door frames are gone. They also gave us a written warranty slip.", "Dec 2026"],
    ["Uzma H.", "Qasimabad", 5, "Careful with the chemicals and asked us to keep the kids out for a few hours. A responsible team.", "Nov 2026"],
    ["Fawad Q.", "Cantonment", 5, "The inspection was thorough and the treatment was effective.", "Nov 2026"],
    ["Lubaina S.", "Saddar", 4, "Good results. A follow-up visit was arranged without us asking.", "Oct 2026"],
  ],
  pest: [
    ["Haseeb J.", "Qasimabad", 4, "Cockroaches in the kitchen reduced a lot after one visit.", "Dec 2026"],
    ["Madiha O.", "Latifabad", 5, "Odour-free spray and gel treatment. Polite staff.", "Nov 2026"],
    ["Irfan L.", "Hirabad", 4, "Okay service. The mosquito spray worked for a few weeks.", "Oct 2026"],
    ["Nasreen V.", "Saddar", 5, "On time and thorough in every corner.", "Oct 2026"],
  ],
};

export const serviceReviews = Object.fromEntries(
  Object.entries(reviewData).map(([id, list]) => [id, list.map(([name, area, stars, text, date]) => ({ name, area, stars, text, date }))])
);

export const faqs = [
  ["Do I need an account?", "No. Your bookings and details are saved in this browser, so you can close the site and find them again when you return."],
  ["How do I pay?", "Pay the provider in cash after the work is complete."],
  ["Can I change my booking time?", "Yes. Open My Bookings and choose Reschedule. You can also cancel any upcoming booking."],
  ["Is the listed price final?", "It is the starting visit charge. Parts and extra work are agreed with the provider before starting."],
  ["How do I know my booking is accepted?", "The progress bar on My Bookings moves from Requested to Accepted, On the way and Completed as the provider updates the job."],
  ["What does an urgent visit mean?", "Urgent bookings are shown first to the provider. A fixed urgent fee of Rs. 500 is added to the estimate."],
  ["Will I see my bookings on another device?", "No. Data stays in the browser where you made the booking."],
];

export const areas = [...new Set(services.map((s) => s.area))];
export const URGENT_FEE = 500;
export const extras = {
  Electrical: [["Extra fan or light point", 300], ["Switchboard replacement", 900]],
  Plumbing: [["Tap or fitting replacement", 400], ["Drain unblocking", 800]],
  "AC & Appliances": [["Gas refill", 3500], ["Deep service", 1200]],
  Cleaning: [["Kitchen degreasing", 1500], ["Sofa cleaning", 2000]],
  Carpentry: [["Lock replacement", 500], ["Cabinet hinge set", 600]],
  Painting: [["Ceiling paint", 2000], ["Wall putty", 1500]],
  "Pest Control": [["Extra room treatment", 600], ["Mosquito fogging", 1000]],
};

export const startOf = (label) => timeSlots.find((t) => t.label === label)?.start ?? 9;
