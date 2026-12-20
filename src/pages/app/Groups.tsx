import { useState } from "react";
import { useOutletContext } from "react-router-dom";
import infoIcon from "../../assets/app/info.svg";
import { Icon } from "../../ui/Icon";
import { Modal } from "../../ui/Modal";
import { AvatarStack } from "../../ui/AvatarStack";
import { useApp } from "../../state/AppState";
import { groups, type Group } from "../../data/groups";
import type { ShellContext } from "../../app/AppShell";
import "./groups.css";

export default function Groups() {
  const { query } = useOutletContext<ShellContext>();
  const { joinedGroup, joinGroup, leaveGroup, showToast } = useApp();
  const [picked, setPicked] = useState<Group | null>(null);
  const q = query.trim().toLowerCase().replace("#", "");
  const list = groups.filter(
    (g) => !q || `project group ${g.id}`.includes(q) || g.about.toLowerCase().includes(q) || g.facilitator.toLowerCase().includes(q),
  );

  return (
    <div className="page-card">
      <h1 className="page-title">Project Groups</h1>
      <p className="page-sub">Join a project group &amp; work to get the best</p>

      {list.length === 0 ? (
        <div className="empty">
          <p className="empty__title">No project groups match "{query}"</p>
          <p className="empty__text">Try a group number, such as "24".</p>
        </div>
      ) : (
        <div className="group-grid">
          {list.map((g) => {
            const mine = joinedGroup === g.id;
            return (
              <article key={g.id} className={`group-card${mine ? " group-card--mine" : ""}`}>
                <div className="group-card__head">
                  <img className="group-card__img" src={g.image} alt="" />
                  <div>
                    <h2 className="group-card__title">
                      Project Group #{g.id} {mine && <span className="chip chip--green">Your group</span>}
                    </h2>
                    <p className="group-card__fac">{g.facilitator}</p>
                  </div>
                </div>
                <p className="group-card__about">{g.about}</p>
                <div className="group-card__foot">
                  <AvatarStack images={g.members} others={g.others + (mine ? 1 : 0)} />
                  <button
                    type="button"
                    className={`abtn abtn--sm group-card__join ${mine ? "abtn--done" : "abtn--primary"}`}
                    onClick={() => setPicked(g)}
                  >
                    {mine ? "Joined" : "Join"}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {picked && (
        <Modal title="Join Group" onClose={() => setPicked(null)}>
          <p className="join__info">
            <span className="join__info-icon">
              <Icon src={infoIcon} size={13.6667} />
            </span>
            <span>
            {joinedGroup && joinedGroup !== picked.id
              ? `You are in Project Group #${joinedGroup}. Joining this group will move you out of it. Project groups can be changed once in 30 days`
              : "You can only join one project group at a time. Project groups can be changed once in 30 days"}
            </span>
          </p>
          <div className="join">
            <img className="join__img" src={picked.image} alt="" />
            <p className="join__title">Project Group #{picked.id}</p>
            <p className="group-card__fac">{picked.facilitator}</p>
            <p className="join__about">{picked.about}</p>
            {joinedGroup === picked.id ? (
              <button
                type="button"
                className="abtn abtn--md abtn--danger join__btn"
                onClick={() => {
                  leaveGroup();
                  setPicked(null);
                  showToast(`You left Project Group #${picked.id}`);
                }}
              >
                Leave group
              </button>
            ) : (
              <button
                type="button"
                className="abtn abtn--md abtn--primary join__btn"
                onClick={() => {
                  joinGroup(picked.id);
                  setPicked(null);
                  showToast(`Welcome to Project Group #${picked.id}`);
                }}
              >
                {joinedGroup ? "Switch to this group" : "Join"}
              </button>
            )}
            <AvatarStack images={picked.members} others={picked.others} />
          </div>
        </Modal>
      )}
    </div>
  );
}
