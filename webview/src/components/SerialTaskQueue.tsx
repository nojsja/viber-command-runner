import { t } from '../i18n';
import { usePanel } from '../context/PanelContext';
import type { SerialTaskQueueItem } from '../types';
import { TrashIcon } from './icons';

function QueueRow({
  item,
  index,
  queuedCount,
  runningAhead,
}: {
  item: SerialTaskQueueItem;
  index: number;
  queuedCount: number;
  runningAhead: boolean;
}) {
  const { removeSerialQueueItem, moveSerialQueueItem } = usePanel();
  const isRunning = item.status === 'running';
  const queuedPosition = isRunning ? -1 : index - (runningAhead ? 1 : 0);

  return (
    <li class={`serial-queue-item${isRunning ? ' is-running' : ''}`}>
      <div class="serial-queue-item-main">
        <span class="serial-queue-item-status">
          {isRunning ? t('serialQueue.running') : t('serialQueue.waiting')}
        </span>
        <span class="serial-queue-item-label" title={item.label}>
          {item.label}
        </span>
        <span class="serial-queue-item-command" title={item.command}>
          {item.command}
        </span>
      </div>
      {!isRunning ? (
        <div class="serial-queue-item-actions">
          <button
            type="button"
            class="ghost serial-queue-move"
            title={t('serialQueue.moveUp')}
            aria-label={t('serialQueue.moveUp')}
            disabled={queuedPosition <= 0}
            onClick={() => moveSerialQueueItem(item.queueId, 'up')}
          >
            ↑
          </button>
          <button
            type="button"
            class="ghost serial-queue-move"
            title={t('serialQueue.moveDown')}
            aria-label={t('serialQueue.moveDown')}
            disabled={queuedPosition < 0 || queuedPosition >= queuedCount - 1}
            onClick={() => moveSerialQueueItem(item.queueId, 'down')}
          >
            ↓
          </button>
          <button
            type="button"
            class="ghost icon-btn serial-queue-remove"
            title={t('serialQueue.remove')}
            aria-label={t('serialQueue.remove')}
            onClick={() => removeSerialQueueItem(item.queueId)}
          >
            <TrashIcon />
          </button>
        </div>
      ) : null}
    </li>
  );
}

export function SerialTaskQueue() {
  const { panelState } = usePanel();
  if (!panelState || panelState.parallelMode) {
    return null;
  }

  const items = panelState.serialTaskQueue ?? [];
  if (items.length <= 1) {
    return null;
  }

  const queuedCount = items.filter((item) => item.status === 'queued').length;
  const runningAhead = items.some((item) => item.status === 'running');

  return (
    <section class="serial-queue panel" aria-label={t('serialQueue.title')}>
      <div class="panel-head serial-queue-head">
        <h2 class="serial-queue-title">{t('serialQueue.title')}</h2>
      </div>
      <ol class="serial-queue-list">
        {items.map((item, index) => (
          <QueueRow
            key={item.queueId}
            item={item}
            index={index}
            queuedCount={queuedCount}
            runningAhead={runningAhead}
          />
        ))}
      </ol>
    </section>
  );
}