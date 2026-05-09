import type { EntityConfig } from '../../config/entities'
import type { EntityRecord } from '../../types/api'

interface DetailPanelProps<T extends EntityRecord> {
  config: EntityConfig<T>
  record: T
}

export function DetailPanel<T extends EntityRecord>({ config, record }: DetailPanelProps<T>) {
  return (
    <section className="detail-panel">
      <div className="section-heading">
        <div className="section-title-group">
          <div className="section-icon">{config.icon}</div>
          <div>
            <p className="eyebrow">GET By ID</p>
            <h2>
              {config.label} #{record.id}
            </h2>
          </div>
        </div>
      </div>

      <dl className="detail-grid">
        {config.detailFields.map((field) => (
          <div key={field.label}>
            <dt>{field.label}</dt>
            <dd>{field.render(record)}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
