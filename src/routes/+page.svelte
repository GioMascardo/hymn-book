<script>
  export let data;
  $: ({ hymnsByName, hymnsByNumber } = data);

  let activeTab = 'AZ';

  /**
   * @param {any[]} classes
   */
  function classNames(...classes) {
    return classes.filter(Boolean).join(" ");
  }
</script>

<div class="w-full">
  <div class="flex py-1 space-x-1 bg-primary-900" role="tablist">
    <button
      on:click={() => activeTab = 'AZ'}
      class={classNames(
        "w-full py-3 text-sm leading-5 font-medium text-primary-700 rounded",
        "focus:outline-none focus:ring-2 ring-offset-2 ring-offset-primary-400 ring-purple-50 ring-opacity-60",
        activeTab === 'AZ'
          ? "bg-purple-50 shadow"
          : "text-primary-100 hover:bg-white/[0.12] hover:text-white"
      )}
      role="tab"
      aria-selected={activeTab === 'AZ'}
    >
      A-Z
    </button>
    <button
      on:click={() => activeTab = '123'}
      class={classNames(
        "w-full py-2.5 text-sm leading-5 font-medium text-primary-700 rounded",
        "focus:outline-none focus:ring-2 ring-offset-2 ring-offset-primary-400 ring-purple-50 ring-opacity-60",
        activeTab === '123'
          ? "bg-white shadow"
          : "text-primary-100 hover:bg-white/[0.12] hover:text-white"
      )}
      role="tab"
      aria-selected={activeTab === '123'}
    >
      1, 2, 3...
    </button>
  </div>

  <div>
    {#if activeTab === 'AZ'}
      <div>
        {#each hymnsByName as hymn (hymn.slug)}
          <a
            href={`/hymn/${hymn.slug}`}
            class="block bg-purple-50 border-b border-primary-100 py-4 px-8 text-primary-900 text-lg font-semibold truncate"
          >
            {hymn.hymnName}
          </a>
        {/each}
      </div>
    {:else}
      <div>
        <div class="grid grid-cols-4 items-center justify-items-center bg-purple-50 text-primary-900 gap-2 py-2">
          {#each hymnsByNumber as hymn (hymn.slug)}
            <a
              href={`/hymn/${hymn.slug}`}
              class="p-4 w-full h-full text-center"
            >
              {hymn.hymnNumber}
            </a>
          {/each}
        </div>
      </div>
    {/if}
  </div>
</div>
