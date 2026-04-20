import { BuildingIcon, DeviceIcon, MessageIcon, RocketIcon } from "./Icons";

const iconMap = {
  rocket: RocketIcon,
  building: BuildingIcon,
  message: MessageIcon,
  device: DeviceIcon,
};

export default function ServiceCard({ icon, title, description }) {
  const Icon = iconMap[icon] ?? RocketIcon;

  return (
    <article className="group rounded-[28px] border border-white/70 bg-white/85 p-7 shadow-[0_22px_55px_rgba(15,23,42,0.08)] backdrop-blur transition duration-300 hover:-translate-y-2 hover:shadow-[0_32px_80px_rgba(37,99,235,0.14)] dark:border-slate-800 dark:bg-slate-900/80 dark:shadow-[0_22px_60px_rgba(2,6,23,0.34)]">
      <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-700 ring-1 ring-blue-100 transition duration-300 group-hover:bg-[linear-gradient(135deg,#0C45C8_0%,#2563EB_52%,#38BDF8_100%)] group-hover:text-white dark:bg-slate-800 dark:text-sky-400 dark:ring-slate-700">
        <Icon />
      </div>
      <h3 className="text-xl font-semibold text-slate-950 dark:text-white">{title}</h3>
      <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">{description}</p>
    </article>
  );
}
