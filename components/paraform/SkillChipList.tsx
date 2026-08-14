"use client";

import { useState } from "react";
import Icon from "@/components/paraform/Icon";

interface SkillChipListProps {
  skills: string[];
  removable?: boolean;
  onChange?: (skills: string[]) => void;
}

export default function SkillChipList({
  skills: initialSkills,
  removable = false,
  onChange,
}: SkillChipListProps) {
  const [skills, setSkills] = useState(initialSkills);
  const [isAdding, setIsAdding] = useState(false);
  const [newSkill, setNewSkill] = useState("");

  const updateSkills = (next: string[]) => {
    setSkills(next);
    onChange?.(next);
  };

  const handleRemove = (skill: string) => {
    updateSkills(skills.filter((item) => item !== skill));
  };

  const handleAdd = () => {
    const trimmed = newSkill.trim();
    if (trimmed && !skills.includes(trimmed)) {
      updateSkills([...skills, trimmed]);
    }
    setNewSkill("");
    setIsAdding(false);
  };

  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-wrap gap-2">
        {skills.map((skill) => (
          <span
            key={skill}
            className="inline-flex h-[27px] items-center gap-1.5 rounded-lg border border-[#3b3b8d] bg-[rgba(59,59,141,0.1)] pl-2.5 pr-1.5 text-[13px] text-[#3b3b8d]"
          >
            {skill}
            {removable && (
              <button
                type="button"
                onClick={() => handleRemove(skill)}
                aria-label={`Remove ${skill}`}
                className="inline-flex shrink-0"
              >
                <Icon name="close" size={15} />
              </button>
            )}
          </span>
        ))}
      </div>
      {removable &&
        (isAdding ? (
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={newSkill}
              onChange={(event) => setNewSkill(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") handleAdd();
                if (event.key === "Escape") {
                  setIsAdding(false);
                  setNewSkill("");
                }
              }}
              placeholder="Skill name"
              autoFocus
              className="h-[27px] rounded-lg border border-[rgba(59,59,141,0.15)] px-2.5 text-[13px] text-[#000014] outline-none"
            />
            <button
              type="button"
              onClick={handleAdd}
              className="text-[13px] font-medium text-[#3b3b8d] underline"
            >
              Add
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setIsAdding(true)}
            className="inline-flex h-[27px] w-fit items-center gap-1.5 rounded-lg border border-[#3b3b8d] px-2.5 text-[13px] text-[#3b3b8d]"
          >
            Add skill
            <Icon name="plus" size={15} />
          </button>
        ))}
    </div>
  );
}
