import React from 'react';
import { Link } from 'react-router-dom';

function StandingsTable({ rows }) {
  if (!rows?.length) return null;
  return (
    <div className="gp-surface" style={{ overflowX: 'auto' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13, minWidth: 520 }}>
        <thead>
          <tr style={{ textAlign: 'left', color: 'var(--gp-text-muted)' }}>
            <th style={cellStyle}>#</th>
            <th style={cellStyle}>Team</th>
            <th style={cellStyleCenter}>P</th>
            <th style={cellStyleCenter}>W</th>
            <th style={cellStyleCenter}>D</th>
            <th style={cellStyleCenter}>L</th>
            <th style={cellStyleCenter}>GD</th>
            <th style={cellStyleCenter}>Pts</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.teamId ?? row.rank} style={{ borderTop: '1px solid var(--gp-border)' }}>
              <td style={cellStyle}>{row.rank}</td>
              <td style={cellStyle}>
                <Link to={`/team/${row.teamId}`} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  {row.teamLogo && (
                    <img src={row.teamLogo} alt="" width={18} height={18} loading="lazy" />
                  )}
                  {row.teamName}
                </Link>
              </td>
              <td style={cellStyleCenter}>{row.played}</td>
              <td style={cellStyleCenter}>{row.win}</td>
              <td style={cellStyleCenter}>{row.draw}</td>
              <td style={cellStyleCenter}>{row.lose}</td>
              <td style={cellStyleCenter}>{row.goalDiff}</td>
              <td style={{ ...cellStyleCenter, fontWeight: 800 }}>{row.points}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const cellStyle = { padding: '10px 12px' };
const cellStyleCenter = { ...cellStyle, textAlign: 'center' };

export default React.memo(StandingsTable);
