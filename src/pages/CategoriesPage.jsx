import React, { useState, useEffect } from 'react';
import { quizQuestions } from '../data/quizQuestions';
import { toast } from '../utils/toast';

const CATEGORY_GROUPS = [
  {
    id: 'programming',
    name: 'Programming Languages',
    emoji: '💻',
    subjects: [
      { key: 'c', name: 'C', dbKey: 'c', icon: '🧩', desc: 'Procedural programming language with close-to-hardware execution.' },
      { key: 'cpp', name: 'C++', dbKey: 'cpp', icon: '💎', desc: 'Object-oriented programming language with generic features.' },
      { key: 'java', name: 'Java', dbKey: 'java', icon: '☕', desc: 'Class-based, portable, write-once-run-anywhere language.' },
      { key: 'python', name: 'Python', dbKey: 'python', icon: '🐍', desc: 'High-level interpreted language known for versatility.' }
    ]
  },
  {
    id: 'web',
    name: 'Web Development',
    emoji: '🌐',
    subjects: [
      { key: 'html', name: 'HTML', dbKey: 'html', icon: '🌐', desc: 'Markup language defining semantic layout of documents.' },
      { key: 'css', name: 'CSS', dbKey: 'css', icon: '🎨', desc: 'Stylesheets defining presentation, animations and borders.' },
      { key: 'javascript', name: 'JavaScript', dbKey: 'javascript', icon: '⚡', desc: 'Scripting language powering client-side functionality.' },
      { key: 'react', name: 'React', dbKey: 'react', icon: '⚛️', desc: 'Component library for single-page user interfaces.' }
    ]
  },
  {
    id: 'core',
    name: 'Core Computer Science',
    emoji: '🖥',
    subjects: [
      { key: 'dbms', name: 'DBMS', dbKey: 'dbms', icon: '🗄️', desc: 'Database systems architecture and relational schemas.' },
      { key: 'os', name: 'Operating Systems', dbKey: 'operating_system', icon: '💻', desc: 'Thread management, virtual memory and scheduling.' },
      { key: 'cn', name: 'Computer Networks', dbKey: 'computer_networks', icon: '🌐', desc: 'TCP/IP protocols, OSI models and routing tables.' },
      { key: 'oop', name: 'OOPs', dbKey: 'oop', icon: '🧱', desc: 'Object-oriented patterns, classes, and inheritance.' }
    ]
  },
  {
    id: 'aptitude',
    name: 'Aptitude & Reasoning',
    emoji: '🧠',
    subjects: [
      { key: 'aptitude', name: 'Aptitude', dbKey: 'aptitude', icon: '🧮', desc: 'Averages, profit margins, and percentage math.' },
      { key: 'lr', name: 'Logical Reasoning', dbKey: 'logical_reasoning', icon: '🧠', desc: 'Pattern deduction, blood relations and syllogisms.' },
      { key: 'quant', name: 'Quantitative Aptitude', dbKey: 'aptitude', icon: '🔢', desc: 'Equations, integers, ratios and probability checks.' },
      { key: 'verbal', name: 'Verbal Ability', dbKey: 'logical_reasoning', icon: '💬', desc: 'Sentence correction, vocabulary and comprehension.' }
    ]
  },
  {
    id: 'database',
    name: 'SQL & Databases',
    emoji: '📚',
    subjects: [
      { key: 'sql_basics', name: 'SQL Basics', dbKey: 'sql', icon: '📊', desc: 'Fundamental relational database query structure.' },
      { key: 'sql_adv', name: 'Advanced SQL', dbKey: 'sql', icon: '📈', desc: 'Correlated subqueries, indexing, and joins optimization.' },
      { key: 'mongodb', name: 'MongoDB', dbKey: 'dbms', icon: '🍃', desc: 'NoSQL document database storage layouts.' }
    ]
  }
];

const FILTER_CHIPS = [
  { id: 'all', label: 'All' },
  { id: 'programming', label: 'Programming' },
  { id: 'web', label: 'Web' },
  { id: 'core', label: 'Core CS' },
  { id: 'aptitude', label: 'Aptitude' },
  { id: 'database', label: 'Database' }
];

export default function CategoriesPage({ onStartQuiz }) {
  const [search, setSearch] = useState('');
  const [activeFilter, setActiveFilter] = useState(() => {
    return localStorage.getItem('lastCategoryFilter') || 'all';
  });
  
  const [selectedDifficulty, setSelectedDifficulty] = useState({}); // { subjectKey: 'easy' | 'medium' | 'hard' }
  const [collapsedGroups, setCollapsedGroups] = useState({}); // { groupId: boolean }

  // Save selected filter in LocalStorage
  useEffect(() => {
    localStorage.setItem('lastCategoryFilter', activeFilter);
  }, [activeFilter]);

  const handleDifficultySelect = (subjectKey, difficulty) => {
    setSelectedDifficulty((prev) => ({
      ...prev,
      [subjectKey]: difficulty
    }));
  };

  const toggleGroupCollapse = (groupId) => {
    setCollapsedGroups((prev) => ({
      ...prev,
      [groupId]: !prev[groupId]
    }));
  };

  const handleStart = (subject) => {
    const diff = selectedDifficulty[subject.key] || 'easy';
    
    // Configure Active Quiz Session
    onStartQuiz({
      id: subject.dbKey,
      name: subject.name,
      icon: subject.icon,
      difficulty: diff,
      isApi: false
    });
    
    toast.success(`Starting ${subject.name} quiz (${diff.toUpperCase()})`);
  };

  // Helper to count matched items dynamically
  const getGroupCounts = (group) => {
    return group.subjects.filter((sub) => {
      return sub.name.toLowerCase().includes(search.toLowerCase());
    }).length;
  };

  return (
    <div className="container animate-fade" style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>Practice Quizzes</h1>
        <p style={styles.subtitle}>Select a subject and choose your difficulty level to test your knowledge.</p>
      </div>

      {/* SEARCH AND FILTER BAR */}
      <div style={styles.searchBarWrapper} className="glass-card">
        <div style={styles.searchContainer}>
          <span style={styles.searchIcon}>🔍</span>
          <input
            type="text"
            placeholder="Search any subject (e.g. Java, SQL, React)..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={styles.searchInput}
          />
        </div>

        <div style={styles.filterChipsRow}>
          {FILTER_CHIPS.map((chip) => {
            const isActive = activeFilter === chip.id;
            return (
              <button
                key={chip.id}
                onClick={() => setActiveFilter(chip.id)}
                style={{
                  ...styles.chipBtn,
                  backgroundColor: isActive ? 'var(--accent-primary)' : 'var(--bg-secondary)',
                  color: isActive ? '#ffffff' : 'var(--text-secondary)',
                  borderColor: isActive ? 'var(--accent-primary)' : 'var(--card-border)'
                }}
              >
                {chip.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* CATEGORIZED SECTIONS */}
      <div style={styles.sectionsList}>
        {CATEGORY_GROUPS.map((group) => {
          // Check filter constraints
          if (activeFilter !== 'all' && activeFilter !== group.id) return null;

          const matchedCount = getGroupCounts(group);
          // If search active and nothing matches this group, hide group completely
          if (search.trim() !== '' && matchedCount === 0) return null;

          const isCollapsed = collapsedGroups[group.id] || false;

          return (
            <div key={group.id} style={styles.groupBlock} className="glass-card">
              {/* Group Header Trigger */}
              <div onClick={() => toggleGroupCollapse(group.id)} style={styles.groupHeader}>
                <div style={styles.groupHeaderLeft}>
                  <span style={{ fontSize: '1.4rem' }}>{group.emoji}</span>
                  <h2 style={styles.groupTitle}>
                    {group.name} ({matchedCount})
                  </h2>
                </div>
                <button style={styles.collapseIndicator}>
                  {isCollapsed ? '➕' : '➖'}
                </button>
              </div>

              {/* Group Cards Grid Container (Collapsible with smooth height/opacity properties) */}
              <div
                style={{
                  ...styles.gridContainer,
                  maxHeight: isCollapsed ? '0px' : '3000px',
                  opacity: isCollapsed ? 0 : 1,
                  padding: isCollapsed ? '0px' : '20px 0px 0px 0px',
                  overflow: 'hidden',
                  transition: 'all 0.5s cubic-bezier(0.16, 1, 0.3, 1)'
                }}
              >
                <div style={styles.grid}>
                  {group.subjects
                    .filter((sub) => sub.name.toLowerCase().includes(search.toLowerCase()))
                    .map((sub) => {
                      const currentDiff = selectedDifficulty[sub.key] || 'easy';
                      const qDb = quizQuestions[sub.dbKey] || {};
                      const totalQuestions = qDb[currentDiff]?.length || 7;
                      const estTime = Math.ceil((totalQuestions * 15) / 60);

                      return (
                        <div key={sub.key} className="glass-card feature-hover-card" style={styles.subjectCard}>
                          <div style={styles.cardHeader}>
                            <span style={styles.cardIcon}>{sub.icon}</span>
                            <h3 style={styles.cardTitle}>{sub.name}</h3>
                          </div>

                          <p style={styles.desc}>{sub.desc}</p>

                          <div style={styles.metaRow}>
                            <span>📝 {totalQuestions} Questions</span>
                            <span>⏱️ {estTime} Mins</span>
                          </div>

                          {/* Difficulty tabs */}
                          <div style={styles.diffRow}>
                            {['easy', 'medium', 'hard'].map((d) => (
                              <button
                                key={d}
                                onClick={() => handleDifficultySelect(sub.key, d)}
                                style={{
                                  ...styles.diffBtn,
                                  backgroundColor: currentDiff === d ? `var(--color-${d === 'easy' ? 'success' : d === 'medium' ? 'warning' : 'error'}-bg)` : 'var(--bg-secondary)',
                                  borderColor: currentDiff === d ? `var(--color-${d === 'easy' ? 'success' : d === 'medium' ? 'warning' : 'error'})` : 'var(--card-border)',
                                  color: currentDiff === d ? `var(--color-${d === 'easy' ? 'success' : d === 'medium' ? 'warning' : 'error'})` : 'var(--text-secondary)'
                                }}
                              >
                                {d}
                              </button>
                            ))}
                          </div>

                          <button
                            onClick={() => handleStart(sub)}
                            className="btn btn-primary"
                            style={styles.startBtn}
                          >
                            Start Quiz
                          </button>
                        </div>
                      );
                    })}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

const styles = {
  container: {
    paddingTop: '30px',
    paddingBottom: '80px',
  },
  header: {
    marginBottom: '32px',
    textAlign: 'center',
  },
  title: {
    fontSize: '2.2rem',
    fontWeight: '800',
    color: 'var(--text-primary)',
  },
  subtitle: {
    color: 'var(--text-secondary)',
    fontSize: '1rem',
    marginTop: '6px',
  },
  searchBarWrapper: {
    padding: '20px',
    marginBottom: '32px',
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
  },
  searchContainer: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    background: 'var(--input-bg)',
    border: '1px solid var(--input-border)',
    borderRadius: '12px',
    padding: '4px 16px',
  },
  searchIcon: {
    fontSize: '1.2rem',
    marginRight: '12px',
    color: 'var(--text-muted)',
  },
  searchInput: {
    width: '100%',
    background: 'none',
    border: 'none',
    outline: 'none',
    color: 'var(--text-primary)',
    fontSize: '1rem',
    padding: '8px 0',
  },
  filterChipsRow: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '10px',
  },
  chipBtn: {
    padding: '8px 16px',
    borderRadius: '20px',
    border: '1px solid',
    fontSize: '0.88rem',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all var(--transition-fast)',
  },
  sectionsList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '30px',
  },
  groupBlock: {
    padding: '24px',
  },
  groupHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    cursor: 'pointer',
    userSelect: 'none',
  },
  groupHeaderLeft: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  groupTitle: {
    fontSize: '1.35rem',
    fontWeight: '800',
    color: 'var(--text-primary)',
  },
  collapseIndicator: {
    background: 'none',
    border: 'none',
    fontSize: '1.2rem',
    cursor: 'pointer',
  },
  gridContainer: {
    width: '100%',
  },
  grid: {
    display: 'grid',
    // Desktop: 4, Tablet: 2, Mobile: 1 (Handled automatically by minmax CSS grid rule)
    gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
    gap: '20px',
  },
  subjectCard: {
    padding: '20px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    minHeight: '300px',
    background: 'var(--bg-primary)',
  },
  cardHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    marginBottom: '10px',
  },
  cardIcon: {
    fontSize: '1.8rem',
  },
  cardTitle: {
    fontSize: '1.1rem',
    fontWeight: '700',
    color: 'var(--text-primary)',
  },
  desc: {
    fontSize: '0.85rem',
    color: 'var(--text-secondary)',
    lineHeight: '1.4',
    marginBottom: '12px',
    flexGrow: 1,
  },
  metaRow: {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '0.8rem',
    color: 'var(--text-muted)',
    fontWeight: '600',
    marginBottom: '14px',
  },
  diffRow: {
    display: 'flex',
    gap: '6px',
    marginBottom: '14px',
  },
  diffBtn: {
    flex: 1,
    padding: '5px 0',
    fontSize: '0.75rem',
    fontWeight: '600',
    textTransform: 'capitalize',
    border: '1px solid',
    borderRadius: '6px',
    cursor: 'pointer',
    transition: 'all var(--transition-fast)',
  },
  startBtn: {
    width: '100%',
    padding: '10px',
    fontSize: '0.88rem',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  }
};
