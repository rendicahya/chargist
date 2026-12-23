<script>
  import { tick } from 'svelte';
  import { flip } from 'svelte/animate';
  import { persisted, persist } from '../lib/persist.js';

  // ids: boks yang tampil saat ini, dalam urutan bawaan
  export let ids;
  // storageKey: kunci localStorage untuk urutan pilihan pengguna (per tab)
  export let storageKey;
  export let T;

  let saved = persisted(storageKey, []);
  if (!Array.isArray(saved)) saved = [];

  // Urutan tersimpan dulu; boks yang belum pernah tersimpan disisipkan di posisi bawaannya
  function arrange(ids, saved) {
    const out = saved.filter(id => ids.includes(id));
    ids.forEach((id, i) => {
      if (!out.includes(id)) out.splice(Math.min(i, out.length), 0, id);
    });
    return out;
  }

  $: order = arrange(ids, saved);

  function save(newOrder) {
    // Boks yang sedang tersembunyi tetap disimpan supaya posisinya tidak hilang
    saved = [...newOrder, ...saved.filter(id => !newOrder.includes(id))];
    persist(storageKey, saved);
  }

  let nodes = {};
  let dragId = null;
  let startY = 0;
  let offset = 0;

  function onPointerDown(e, id) {
    if (e.button !== undefined && e.button !== 0) return;
    e.preventDefault();
    dragId = id;
    startY = e.clientY;
    offset = 0;
  }

  // Boks tersembunyi (display: none) punya offsetParent null; dilewati saat menukar posisi
  const isVisible = (id) => nodes[id]?.offsetParent != null;

  function neighbor(i, dir) {
    for (let j = i + dir; j >= 0 && j < order.length; j += dir) {
      if (isVisible(order[j])) return j;
    }
    return -1;
  }

  // Pindahkan boks ke depan (dir -1) atau belakang (dir 1) tetangga terlihat ke-j
  function moveTo(id, j, dir) {
    const rest = order.filter(x => x !== id);
    const k = rest.indexOf(order[j]);
    rest.splice(dir < 0 ? k : k + 1, 0, id);
    return rest;
  }

  let swapping = false;
  async function onPointerMove(e) {
    if (dragId === null || swapping) return;
    offset = e.clientY - startY;
    const i = order.indexOf(dragId);
    const el = nodes[dragId];
    const p = neighbor(i, -1);
    const n = neighbor(i, 1);
    const prev = p >= 0 ? nodes[order[p]] : null;
    const next = n >= 0 ? nodes[order[n]] : null;
    const center = el.offsetTop + offset + el.offsetHeight / 2;

    let newOrder = null;
    if (prev && center < prev.offsetTop + prev.offsetHeight / 2) newOrder = moveTo(dragId, p, -1);
    else if (next && center > next.offsetTop + next.offsetHeight / 2) newOrder = moveTo(dragId, n, 1);

    if (newOrder) {
      // Posisi tata letak boks bergeser; geser titik awal supaya boks tetap di bawah jari
      swapping = true;
      const before = el.offsetTop;
      save(newOrder);
      await tick();
      startY += el.offsetTop - before;
      offset = e.clientY - startY;
      swapping = false;
    }
  }

  function onPointerUp() {
    dragId = null;
    offset = 0;
  }

  async function onKeyDown(e, id) {
    const dir = e.key === 'ArrowUp' ? -1 : e.key === 'ArrowDown' ? 1 : 0;
    if (!dir) return;
    e.preventDefault();
    const j = neighbor(order.indexOf(id), dir);
    if (j < 0) return;
    save(moveTo(id, j, dir));
    await tick();
    nodes[id]?.querySelector('.reorder-handle')?.focus();
  }
</script>

<!-- Didengar di window, bukan di pegangan: pointer capture lepas saat boks dipindah di DOM -->
<svelte:window on:pointermove={onPointerMove} on:pointerup={onPointerUp} on:pointercancel={onPointerUp} />

<!-- flex gap (bukan space-y) supaya boks tersembunyi tidak menyisakan margin -->
<div class="flex flex-col gap-3">
  {#each order as id (id)}
    <div
      bind:this={nodes[id]}
      class="reorder-item relative {dragId === id ? 'z-10 shadow-lg rounded-xl' : ''}"
      style={dragId === id ? `transform: translateY(${offset}px)` : ''}
      animate:flip={{ duration: dragId === id ? 0 : 150 }}
    >
      <slot item={id} />
      <button
        type="button"
        class="reorder-handle absolute top-1.5 right-1.5 p-1.5 rounded-lg text-slate-300 hover:text-slate-500 hover:bg-slate-100
          {dragId === id ? 'cursor-grabbing text-slate-500' : 'cursor-grab'}"
        style="touch-action: none"
        aria-label={T.dragToReorder}
        title={T.dragToReorder}
        on:pointerdown={(e) => onPointerDown(e, id)}
        on:keydown={(e) => onKeyDown(e, id)}
      >
        <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
          <circle cx="9" cy="6" r="1.6"/><circle cx="15" cy="6" r="1.6"/>
          <circle cx="9" cy="12" r="1.6"/><circle cx="15" cy="12" r="1.6"/>
          <circle cx="9" cy="18" r="1.6"/><circle cx="15" cy="18" r="1.6"/>
        </svg>
      </button>
    </div>
  {/each}
</div>
