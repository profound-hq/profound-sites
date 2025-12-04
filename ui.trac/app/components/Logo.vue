<template>
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 240 50"
    width="240"
    height="50"
  >
    <!-- Rounded square icon background -->
    <rect x="3" y="3" width="44" height="44" rx="11" fill="#1e4b7b" />

    <!-- White circular arrow -->
    <g transform="translate(25, 25)">
      <!-- Main circle part of arrow -->
      <path
        d="M 0,-11 A 11,11 0 1,1 0,11"
        fill="none"
        stroke="white"
        stroke-width="3.2"
        stroke-linecap="round"
      />

      <!-- Arrow head -->
      <path
        d="M -5,-11 L 0,-11 L 0,-6"
        fill="none"
        stroke="white"
        stroke-width="3.2"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </g>

    <!-- Red dot -->
    <circle cx="41" cy="13" r="5" fill="#d63447" />

    <!-- Text "Track" in dark blue -->
    <text
      x="50"
      y="33"
      font-family="Arial, sans-serif"
      font-size="24"
      font-weight="400"
      letter-spacing="-1"
      fill="#2c5f8d"
    >
      Trac
    </text>

    <text
      x="95"
      y="33"
      font-family="Arial, sans-serif"
      font-size="24"
      font-weight="400"
      fill="#d63447"
    >
      45
    </text>
  </svg>
</template>

