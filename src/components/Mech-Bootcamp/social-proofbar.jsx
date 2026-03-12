import { Users, Trophy, Star, TrendingUp } from "lucide-react";

const stats = [
  {
    icon: Users,
    value: "500+",
    label: "Engineers Trained",
  },
  {
    icon: Trophy,
    value: "4",
    label: "Portfolio Projects",
  },
  {
    icon: Star,
    value: "4.9/5",
    label: "Avg. Rating",
  },
  {
    icon: TrendingUp,
    value: "92%",
    label: "Completion Rate",
  },
];

export function SocialProofBar() {
  return (
    <section className="border-y border-gray-200 bg-gray-100 py-8">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="grid grid-cols-2 gap-6 md:grid-cols-4 md:gap-8">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col items-center gap-2 text-center"
            >
              <stat.icon className="h-5 w-5 text-purple-600" />
              <span className="text-2xl font-extrabold tracking-tight text-gray-900 lg:text-3xl">
                {stat.value}
              </span>
              <span className="text-xs font-medium uppercase tracking-wider text-gray-600">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}