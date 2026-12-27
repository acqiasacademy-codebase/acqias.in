export const site = {
  name: "ACQ IAS Academy",
  tagline: "Always Committed To Quality",
  city: "Bhubaneswar",
  address: "Quantum Leap, Plot No. 96/3603, Jayadev Vihar, Bhubaneswar, Odisha 751013, India",
  phone: "+91 93379 18500",
  phoneSecondary: "+91 98765 43210", // TODO: replace with the confirmed secondary contact number.
  email: "iasacq@gmail.com",
  url: (process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://acqias.in").replace(/\/+$/, ""),
  description: "OCS (Odisha Civil Services) examination coaching in Bhubaneswar, Odisha, with Prelims, Mains and Interview guidance in offline, online and hybrid modes.",
};
