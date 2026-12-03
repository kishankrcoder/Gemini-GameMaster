
import { Shield, Heart, Search, Skull, Activity } from "lucide-react";
import { motion } from "framer-motion";

export default function PlayerStatus({ playerName, chapter, stats }) {
  const items = [
    {
      label: "TRUST",
      value: stats.trust,
      icon: Shield,
      color: "#60A5FA"
    },
    {
      label: "DANGER",
      value: stats.danger,
      icon: Skull,
      color: "#F87171"
    },
    {
      label: "DISCOVERY",
      value: stats.discovery,
      icon: Search,
      color: "#A78BFA"
    }
  ];

  return (
    <aside className="status-panel">
      <div className="status-heading">
        <Activity size={17} />
        PLAYER STATUS
      </div>

      <div className="player-profile">
        <div className="avatar">
          <Heart size={22} />
        </div>
        <div>
          <strong>{playerName}</strong>
          <p>THE ADVENTURER</p>
        </div>
      </div>

      <div className="chapter-info">
        <span>CURRENT CHAPTER</span>
        <strong>Chapter {chapter}</strong>
      </div>

      {items.map((item, index) => {
        const Icon = item.icon;

        return (
          <motion.div
            className="stat-item"
            key={item.label}
            initial={{ opacity: 0, x: 15 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <div className="stat-top">
              <span>
                <Icon size={15} style={{ color: item.color }} />
                {item.label}
              </span>
              <strong>{item.value}/100</strong>
            </div>

            <div className="stat-track">
              <motion.div
                className="stat-fill"
                animate={{ width: `${item.value}%` }}
                style={{ background: item.color }}
              />
            </div>
          </motion.div>
        );
      })}

      <div className="status-tip">
        <span>✦</span>
        Every decision changes your journey.
      </div>
    </aside>
  );
}
