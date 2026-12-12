import { FolderOpen, UserCheck, SearchCheck, Sparkles, Home, Briefcase, Camera, Settings } from 'lucide-react';
import { BOARD_CLUES } from '../data/portfolioData';

export function LeftHudRail({ foundClues, xp, portraitUnlocked, onShowProgress }) {
  const totalClues = BOARD_CLUES.length;
  const dossierIds = BOARD_CLUES.filter((c) => c.category === 'dossier').map((c) => c.id);
  const foundDossiers = dossierIds.filter((id) => foundClues.includes(id)).length;

  return (
    <aside className="hud-left-rail" aria-label="Investigation progress">
      <button type="button" className="hud-badge" onClick={onShowProgress} title="View Dossier Progress">
        <div className="hud-badge-icon">
          <FolderOpen size={16} />
        </div>
        <div className="hud-badge-meta">
          <span className="hud-badge-label">Files</span>
          <span className="hud-badge-val">
            {foundDossiers}/{dossierIds.length}
          </span>
        </div>
      </button>

      <button type="button" className="hud-badge" onClick={onShowProgress} title="Suspect Identity Status">
        <div className="hud-badge-icon">
          <UserCheck size={16} />
        </div>
        <div className="hud-badge-meta">
          <span className="hud-badge-label">Suspect</span>
          <span className="hud-badge-val">{portraitUnlocked ? '1/1' : '0/1'}</span>
        </div>
      </button>

      <button type="button" className="hud-badge" onClick={onShowProgress} title="Clues Examined">
        <div className="hud-badge-icon">
          <SearchCheck size={16} />
        </div>
        <div className="hud-badge-meta">
          <span className="hud-badge-label">Clues</span>
          <span className="hud-badge-val">
            {foundClues.length}/{totalClues}
          </span>
        </div>
      </button>

      <button type="button" className="hud-badge" onClick={onShowProgress} title="Detective Experience Points">
        <div className="hud-badge-icon">
          <Sparkles size={16} />
        </div>
        <div className="hud-badge-meta">
          <span className="hud-badge-label">XP</span>
          <span className="hud-badge-val">{xp}</span>
        </div>
      </button>
    </aside>
  );
}

export function RightNavRail({ activeView, onChangeView, onOpenSettings }) {
  const tabs = [
    { id: 'board', label: 'Board', icon: Home },
    { id: 'linkedin', label: 'LinkedIn', icon: Briefcase },
    { id: 'hobbies', label: 'Hobbies', icon: Camera },
  ];

  return (
    <nav className="nav-right-rail" aria-label="Case navigation">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        return (
          <button
            key={tab.id}
            type="button"
            className={`nav-tab-btn ${activeView === tab.id ? 'active' : ''}`}
            onClick={() => onChangeView(tab.id)}
            title={tab.label}
          >
            <Icon size={22} />
            <span>{tab.label}</span>
          </button>
        );
      })}

      <button
        type="button"
        className="nav-tab-btn"
        onClick={onOpenSettings}
        title="Investigation Settings"
      >
        <Settings size={22} />
        <span>Tools</span>
      </button>
    </nav>
  );
}
