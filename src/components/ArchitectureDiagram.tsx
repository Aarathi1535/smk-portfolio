import { useState } from 'react';
import { ArrowDown } from 'lucide-react';
import { ArchitectureStage, ProjectData } from '../data/portfolio';
import './ArchitectureDiagram.css';

interface ArchitectureDiagramProps {
  project: ProjectData;
  compact?: boolean;
}

export function ArchitectureDiagram({ project, compact = false }: ArchitectureDiagramProps) {
  const [selectedId, setSelectedId] = useState<string>(project.architectureStages[0]?.id ?? '');

  const selectedStage: ArchitectureStage | undefined =
    project.architectureStages.find((s) => s.id === selectedId) ?? project.architectureStages[0];

  const renderNode = (stage: ArchitectureStage, stepIndex?: string) => {
    const isSelected = selectedStage?.id === stage.id;
    return (
      <button
        key={stage.id}
        type="button"
        onClick={() => setSelectedId(stage.id)}
        className={`arch-node ${isSelected ? 'is-selected' : ''}`}
        aria-pressed={isSelected}
      >
        <div>
          <p className="arch-node-title">{stage.title}</p>
          <p className="arch-node-sub">{stage.subtitle}</p>
        </div>
        {stepIndex && <span className="arch-node-badge">{stepIndex}</span>}
      </button>
    );
  };

  const isNextGenEval = project.slug === 'nextgen-eval';
  const domainStyle = !isNextGenEval
    ? ({
        '--accent': 'var(--cyber-accent)',
        '--accent-subtle': 'var(--cyber-subtle)',
        '--accent-border': 'var(--cyber-border)',
      } as React.CSSProperties)
    : undefined;

  return (
    <div
      className="arch-wrapper"
      style={domainStyle}
      aria-label={`${project.name} Interactive Architecture Diagram`}
    >
      <div className="arch-topbar">
        <span className="arch-label">System Architecture · {project.name}</span>
        <span className="arch-hint">Select any stage to inspect data flow</span>
      </div>

      <div className="arch-canvas">
        {isNextGenEval ? (
          <>
            <div className="arch-branches">
              <div className="arch-branch-col">
                <span className="arch-branch-tag">Track A · Reference Schema</span>
                {renderNode(project.architectureStages[0], '01A')}
                <div className="arch-arrow-down" aria-hidden="true">
                  <ArrowDown size={15} />
                </div>
                {renderNode(project.architectureStages[1], '02A')}
                <div className="arch-arrow-down" aria-hidden="true">
                  <ArrowDown size={15} />
                </div>
                {renderNode(project.architectureStages[2], '03A')}
              </div>

              <div className="arch-branch-col">
                <span className="arch-branch-tag">Track B · Student Submission</span>
                {renderNode(project.architectureStages[3], '01B')}
                <div className="arch-arrow-down" aria-hidden="true">
                  <ArrowDown size={15} />
                </div>
                {renderNode(project.architectureStages[4], '02B')}
                <div className="arch-arrow-down" aria-hidden="true">
                  <ArrowDown size={15} />
                </div>
                {renderNode(project.architectureStages[5], '03B')}
              </div>
            </div>

            <div className="arch-converge-bar" aria-hidden="true">
              <span className="arch-converge-line" />
              <span>Canonical Exam JSON + Student JSON</span>
              <span className="arch-converge-line" />
            </div>

            <div className="arch-converge-stack">
              {renderNode(project.architectureStages[6], '04')}
              <div className="arch-arrow-down" aria-hidden="true">
                <ArrowDown size={15} />
              </div>
              {renderNode(project.architectureStages[7], '05')}
            </div>
          </>
        ) : (
          <div className="arch-linear">
            {project.architectureStages.map((stage, idx) => (
              <div key={stage.id} className="arch-linear-step">
                {renderNode(stage, `0${idx + 1}`)}
                {idx < project.architectureStages.length - 1 && (
                  <div className="arch-arrow-down" aria-hidden="true">
                    <ArrowDown size={15} />
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {selectedStage && !compact && (
        <div className="arch-inspector" role="region" aria-live="polite">
          <div className="arch-inspector-head">
            <h4 className="arch-inspector-title">{selectedStage.title}</h4>
            <span className="arch-inspector-sub">{selectedStage.subtitle}</span>
          </div>
          <p className="arch-inspector-desc">{selectedStage.detail}</p>
          <div className="arch-io-grid">
            {selectedStage.inputs && selectedStage.inputs.length > 0 && (
              <div className="arch-io-group">
                <span className="arch-io-label">In:</span>
                {selectedStage.inputs.map((inp) => (
                  <span key={inp} className="arch-io-chip">
                    {inp}
                  </span>
                ))}
              </div>
            )}
            {selectedStage.outputs && selectedStage.outputs.length > 0 && (
              <div className="arch-io-group">
                <span className="arch-io-label">Out:</span>
                {selectedStage.outputs.map((out) => (
                  <span key={out} className="arch-io-chip">
                    {out}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
