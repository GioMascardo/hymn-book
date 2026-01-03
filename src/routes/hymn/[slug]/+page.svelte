<script>
  export let data;
  $: ({ hymn } = data);
</script>

<div class="flex flex-col min-h-screen min-w-full bg-primary-900 items-center text-purple-50 py-8 px-4">
  <header class=" container md:max-w-screen-sm justify-start mb-4">
    <a href="/" aria-label="Go home">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        class="h-6 w-6 fill-primary-50"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width={2}
          d="M10 19l-7-7m0 0l7-7m-7 7h18"
        />
      </svg>
    </a>
  </header>
  <div
    class="flex items-center justify-start md:justify-center min-h-[10vh] max-w-screen-sm w-full"
    id="title"
  >
    <h1 class="font-bold text-3xl text-purple-50">{hymn.hymnName}</h1>
  </div>
  <div
    class="max-w-screen-sm"
  >
    {@html hymn.lyrics.html}
  </div>
</div>
