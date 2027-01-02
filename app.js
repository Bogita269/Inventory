// 8x8 pixel icons
const ART={Photos:'ff,81,85,81,91,bb,ff,ff',Videos:'00,fe,cf,ef,fe,cf,fe,00',Docs:'7c,46,47,5d,41,5d,41,7f',Notes:'7e,ff,42,5a,42,5a,42,7e',Sounds:'08,18,f8,f8,f8,18,08,00',add:'18,18,18,ff,ff,18,18,18',note:'06,0f,1f,3e,7c,f8,f0,e0',more:'ee,ee,ee,00,ee,e4,ee,00',less:'00,00,00,ff,ff,00,00,00',down:'18,18,18,ff,7e,3c,18,ff',up:'ff,18,3c,7e,ff,18,18,18'};
// Your own pictures for these icons
const PICS={"Videos": "data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%2796%27%20height%3D%2796%27%20viewBox%3D%270%200%2016%2016%27%20shape-rendering%3D%27crispEdges%27%3E%3Crect%20x%3D%272%27%20y%3D%271%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%273%27%20y%3D%271%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%274%27%20y%3D%271%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%279%27%20y%3D%271%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%2710%27%20y%3D%271%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%2711%27%20y%3D%271%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%271%27%20y%3D%272%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%272%27%20y%3D%272%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23c58af0%27/%3E%3Crect%20x%3D%273%27%20y%3D%272%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23c58af0%27/%3E%3Crect%20x%3D%274%27%20y%3D%272%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23c58af0%27/%3E%3Crect%20x%3D%275%27%20y%3D%272%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%278%27%20y%3D%272%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%279%27%20y%3D%272%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23c58af0%27/%3E%3Crect%20x%3D%2710%27%20y%3D%272%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23c58af0%27/%3E%3Crect%20x%3D%2711%27%20y%3D%272%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23c58af0%27/%3E%3Crect%20x%3D%2712%27%20y%3D%272%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%271%27%20y%3D%273%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%272%27%20y%3D%273%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23c58af0%27/%3E%3Crect%20x%3D%273%27%20y%3D%273%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%274%27%20y%3D%273%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%238350b0%27/%3E%3Crect%20x%3D%275%27%20y%3D%273%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%278%27%20y%3D%273%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%279%27%20y%3D%273%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23c58af0%27/%3E%3Crect%20x%3D%2710%27%20y%3D%273%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%2711%27%20y%3D%273%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%238350b0%27/%3E%3Crect%20x%3D%2712%27%20y%3D%273%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%271%27%20y%3D%274%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%272%27%20y%3D%274%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%238350b0%27/%3E%3Crect%20x%3D%273%27%20y%3D%274%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%238350b0%27/%3E%3Crect%20x%3D%274%27%20y%3D%274%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%238350b0%27/%3E%3Crect%20x%3D%275%27%20y%3D%274%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%278%27%20y%3D%274%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%279%27%20y%3D%274%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%238350b0%27/%3E%3Crect%20x%3D%2710%27%20y%3D%274%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%238350b0%27/%3E%3Crect%20x%3D%2711%27%20y%3D%274%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%238350b0%27/%3E%3Crect%20x%3D%2712%27%20y%3D%274%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%272%27%20y%3D%275%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%273%27%20y%3D%275%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%274%27%20y%3D%275%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%279%27%20y%3D%275%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%2710%27%20y%3D%275%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%2711%27%20y%3D%275%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%271%27%20y%3D%276%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%272%27%20y%3D%276%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%273%27%20y%3D%276%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%274%27%20y%3D%276%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%275%27%20y%3D%276%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%276%27%20y%3D%276%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%277%27%20y%3D%276%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%278%27%20y%3D%276%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%279%27%20y%3D%276%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%2710%27%20y%3D%276%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%2714%27%20y%3D%276%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%271%27%20y%3D%277%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%272%27%20y%3D%277%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23c58af0%27/%3E%3Crect%20x%3D%273%27%20y%3D%277%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23c58af0%27/%3E%3Crect%20x%3D%274%27%20y%3D%277%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23c58af0%27/%3E%3Crect%20x%3D%275%27%20y%3D%277%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23c58af0%27/%3E%3Crect%20x%3D%276%27%20y%3D%277%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23c58af0%27/%3E%3Crect%20x%3D%277%27%20y%3D%277%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23c58af0%27/%3E%3Crect%20x%3D%278%27%20y%3D%277%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23c58af0%27/%3E%3Crect%20x%3D%279%27%20y%3D%277%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23c58af0%27/%3E%3Crect%20x%3D%2710%27%20y%3D%277%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%2713%27%20y%3D%277%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%2714%27%20y%3D%277%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%271%27%20y%3D%278%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%272%27%20y%3D%278%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23c58af0%27/%3E%3Crect%20x%3D%273%27%20y%3D%278%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23fff3d6%27/%3E%3Crect%20x%3D%274%27%20y%3D%278%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23fff3d6%27/%3E%3Crect%20x%3D%275%27%20y%3D%278%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23c58af0%27/%3E%3Crect%20x%3D%276%27%20y%3D%278%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23c58af0%27/%3E%3Crect%20x%3D%277%27%20y%3D%278%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23c58af0%27/%3E%3Crect%20x%3D%278%27%20y%3D%278%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23c58af0%27/%3E%3Crect%20x%3D%279%27%20y%3D%278%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%238350b0%27/%3E%3Crect%20x%3D%2710%27%20y%3D%278%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%2711%27%20y%3D%278%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%2712%27%20y%3D%278%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%2713%27%20y%3D%278%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23c58af0%27/%3E%3Crect%20x%3D%2714%27%20y%3D%278%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%271%27%20y%3D%279%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%272%27%20y%3D%279%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23c58af0%27/%3E%3Crect%20x%3D%273%27%20y%3D%279%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23c58af0%27/%3E%3Crect%20x%3D%274%27%20y%3D%279%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23c58af0%27/%3E%3Crect%20x%3D%275%27%20y%3D%279%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23c58af0%27/%3E%3Crect%20x%3D%276%27%20y%3D%279%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23c58af0%27/%3E%3Crect%20x%3D%277%27%20y%3D%279%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23c58af0%27/%3E%3Crect%20x%3D%278%27%20y%3D%279%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23c58af0%27/%3E%3Crect%20x%3D%279%27%20y%3D%279%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%238350b0%27/%3E%3Crect%20x%3D%2710%27%20y%3D%279%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%2711%27%20y%3D%279%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%238350b0%27/%3E%3Crect%20x%3D%2712%27%20y%3D%279%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23c58af0%27/%3E%3Crect%20x%3D%2713%27%20y%3D%279%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23c58af0%27/%3E%3Crect%20x%3D%2714%27%20y%3D%279%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%271%27%20y%3D%2710%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%272%27%20y%3D%2710%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23c58af0%27/%3E%3Crect%20x%3D%273%27%20y%3D%2710%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23ffd45c%27/%3E%3Crect%20x%3D%274%27%20y%3D%2710%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23ffd45c%27/%3E%3Crect%20x%3D%275%27%20y%3D%2710%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23c58af0%27/%3E%3Crect%20x%3D%276%27%20y%3D%2710%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23ffd45c%27/%3E%3Crect%20x%3D%277%27%20y%3D%2710%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23ffd45c%27/%3E%3Crect%20x%3D%278%27%20y%3D%2710%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23c58af0%27/%3E%3Crect%20x%3D%279%27%20y%3D%2710%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%238350b0%27/%3E%3Crect%20x%3D%2710%27%20y%3D%2710%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%2711%27%20y%3D%2710%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%238350b0%27/%3E%3Crect%20x%3D%2712%27%20y%3D%2710%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23c58af0%27/%3E%3Crect%20x%3D%2713%27%20y%3D%2710%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23c58af0%27/%3E%3Crect%20x%3D%2714%27%20y%3D%2710%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%271%27%20y%3D%2711%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%272%27%20y%3D%2711%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23c58af0%27/%3E%3Crect%20x%3D%273%27%20y%3D%2711%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23c58af0%27/%3E%3Crect%20x%3D%274%27%20y%3D%2711%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23c58af0%27/%3E%3Crect%20x%3D%275%27%20y%3D%2711%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23c58af0%27/%3E%3Crect%20x%3D%276%27%20y%3D%2711%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23c58af0%27/%3E%3Crect%20x%3D%277%27%20y%3D%2711%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23c58af0%27/%3E%3Crect%20x%3D%278%27%20y%3D%2711%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23c58af0%27/%3E%3Crect%20x%3D%279%27%20y%3D%2711%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%238350b0%27/%3E%3Crect%20x%3D%2710%27%20y%3D%2711%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%2711%27%20y%3D%2711%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%2712%27%20y%3D%2711%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%2713%27%20y%3D%2711%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%238350b0%27/%3E%3Crect%20x%3D%2714%27%20y%3D%2711%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%271%27%20y%3D%2712%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%272%27%20y%3D%2712%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%238350b0%27/%3E%3Crect%20x%3D%273%27%20y%3D%2712%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%238350b0%27/%3E%3Crect%20x%3D%274%27%20y%3D%2712%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%238350b0%27/%3E%3Crect%20x%3D%275%27%20y%3D%2712%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%238350b0%27/%3E%3Crect%20x%3D%276%27%20y%3D%2712%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%238350b0%27/%3E%3Crect%20x%3D%277%27%20y%3D%2712%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%238350b0%27/%3E%3Crect%20x%3D%278%27%20y%3D%2712%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%238350b0%27/%3E%3Crect%20x%3D%279%27%20y%3D%2712%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%238350b0%27/%3E%3Crect%20x%3D%2710%27%20y%3D%2712%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%2713%27%20y%3D%2712%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%2714%27%20y%3D%2712%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%271%27%20y%3D%2713%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%272%27%20y%3D%2713%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%273%27%20y%3D%2713%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%274%27%20y%3D%2713%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%275%27%20y%3D%2713%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%276%27%20y%3D%2713%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%277%27%20y%3D%2713%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%278%27%20y%3D%2713%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%279%27%20y%3D%2713%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%2710%27%20y%3D%2713%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%2714%27%20y%3D%2713%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3C/svg%3E", "Docs": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAYAAADDPmHLAAADUElEQVR42u3cTUgUYRjA8Wdd0eqiQh+26GoZRARqQuKluxh9mkGUmJGbhgVRfkBBdZGCAqm8dEgh+rAIpJKCPER2SMNUxD5QMna3NV1DV10oD23XDvvO6rrvOpv/3/VxZqeZvzM7L5gIAAAAlh1LOBulJyUEOHVBvRWRHcEGzqnf+i+mZeGXM45rFh325ESxJyea7rgIYJkjAAIAAYAAQABgHWDx6wBr1q6Wng8d/+/rXFruYja/JiI1utYJWAdgnYAAQAAgABAACAChxXMKIsdqjZNVK9Xf5AOBwIpZ/68Ug1347cmJc7peEwlAsy2b7dLY4FDOH7V1Vt9ueVFtsIsDIvKERwCCrhMQAAgABAACAAGA18BYs2mjTfYUFSjnQ189hR8/O1MN3gSaVLNw1wkIIIrysrMkLztLOb989f7xELto4hGAiK4TEABfAkEAIAAQAFgHWHotzQ+lr29AOb94qVZSUpJMeTLd371ypfFx2Nt/GXaH+pG7IealMR9AV1ePtD9/pZzX1p0ybQBTPr90vO7V+RFHIh0AjwC+A4AAQAAgABAAWAfQrLW1TZpu3VHOveMThtuXFB8Ta7z6sN90PtV6/Dr3P+4cFP+0+t9fVnU99gOY9s3ItxFn2Nu7XJ4l/Y3J3GDXtu+EPxMyOxnd/4KRRwDfAUAAIAAQAAgArANoVuEolQpHKWeeOwAIAAQAAgABgABAACAAEAAIAAQAAgABgABAANDHdH8eXlVZY/jn4bHsRGWZnL9whjsACAAEAAIAAYAAQABgHWCe3nW/FJst1ZTH9r67V4r3l3MHAAGAAEAAIAAQAHgNnL/MzHTJydmqnA8PjYjX+1M5N9o2Evr7B5Wz0dExw89fb1tHAKHU1Z+Wunr1vCC/UDyeH8q5092n9fh27TysnG3P3ybP2u/xCAABgABAACAAEABYB4ickoO7xeebUc5bmh9o/fyj5YeUs4yMNALQ7ey5k4Zze1qu1s/Xvc7AIwAEAAIAAYAAQADgNXBBbtxs4Kou5wD27iviqvIIAAGAAEAAIAAQAMzzGjg5NiJe1yfOPHcAEAAIAAQAAgABgAAQfZZwNkpPSghw6szH5ZuzcAcAAYAAQAAgABAACAAAAADAv/4Ct9Kot6zHptEAAAAASUVORK5CYII=", "Notes": "data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%2796%27%20height%3D%2796%27%20viewBox%3D%270%200%2016%2016%27%20shape-rendering%3D%27crispEdges%27%3E%3Crect%20x%3D%2711%27%20y%3D%270%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%2712%27%20y%3D%270%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%2713%27%20y%3D%270%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%2710%27%20y%3D%271%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%2711%27%20y%3D%271%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23e8584f%27/%3E%3Crect%20x%3D%2712%27%20y%3D%271%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23e8584f%27/%3E%3Crect%20x%3D%2713%27%20y%3D%271%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23a8322f%27/%3E%3Crect%20x%3D%2714%27%20y%3D%271%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%271%27%20y%3D%272%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%272%27%20y%3D%272%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%273%27%20y%3D%272%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%274%27%20y%3D%272%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%275%27%20y%3D%272%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%276%27%20y%3D%272%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%277%27%20y%3D%272%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%278%27%20y%3D%272%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%279%27%20y%3D%272%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%2710%27%20y%3D%272%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%2711%27%20y%3D%272%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23cfc8c0%27/%3E%3Crect%20x%3D%2712%27%20y%3D%272%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23e8584f%27/%3E%3Crect%20x%3D%2713%27%20y%3D%272%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23a8322f%27/%3E%3Crect%20x%3D%2714%27%20y%3D%272%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%271%27%20y%3D%273%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%272%27%20y%3D%273%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23fff3d6%27/%3E%3Crect%20x%3D%273%27%20y%3D%273%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23fff3d6%27/%3E%3Crect%20x%3D%274%27%20y%3D%273%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23fff3d6%27/%3E%3Crect%20x%3D%275%27%20y%3D%273%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23fff3d6%27/%3E%3Crect%20x%3D%276%27%20y%3D%273%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23fff3d6%27/%3E%3Crect%20x%3D%277%27%20y%3D%273%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23fff3d6%27/%3E%3Crect%20x%3D%278%27%20y%3D%273%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23fff3d6%27/%3E%3Crect%20x%3D%279%27%20y%3D%273%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%2710%27%20y%3D%273%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23ffd45c%27/%3E%3Crect%20x%3D%2711%27%20y%3D%273%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23cfc8c0%27/%3E%3Crect%20x%3D%2712%27%20y%3D%273%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23cfc8c0%27/%3E%3Crect%20x%3D%2713%27%20y%3D%273%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%271%27%20y%3D%274%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%272%27%20y%3D%274%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23fff3d6%27/%3E%3Crect%20x%3D%273%27%20y%3D%274%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%238d837b%27/%3E%3Crect%20x%3D%274%27%20y%3D%274%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%238d837b%27/%3E%3Crect%20x%3D%275%27%20y%3D%274%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%238d837b%27/%3E%3Crect%20x%3D%276%27%20y%3D%274%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%238d837b%27/%3E%3Crect%20x%3D%277%27%20y%3D%274%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23fff3d6%27/%3E%3Crect%20x%3D%278%27%20y%3D%274%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%279%27%20y%3D%274%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23ffd45c%27/%3E%3Crect%20x%3D%2710%27%20y%3D%274%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23ffd45c%27/%3E%3Crect%20x%3D%2711%27%20y%3D%274%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23d98b22%27/%3E%3Crect%20x%3D%2712%27%20y%3D%274%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%271%27%20y%3D%275%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%272%27%20y%3D%275%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23fff3d6%27/%3E%3Crect%20x%3D%273%27%20y%3D%275%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23fff3d6%27/%3E%3Crect%20x%3D%274%27%20y%3D%275%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23fff3d6%27/%3E%3Crect%20x%3D%275%27%20y%3D%275%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23fff3d6%27/%3E%3Crect%20x%3D%276%27%20y%3D%275%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23fff3d6%27/%3E%3Crect%20x%3D%277%27%20y%3D%275%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%278%27%20y%3D%275%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23ffd45c%27/%3E%3Crect%20x%3D%279%27%20y%3D%275%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23ffd45c%27/%3E%3Crect%20x%3D%2710%27%20y%3D%275%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23d98b22%27/%3E%3Crect%20x%3D%2711%27%20y%3D%275%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%271%27%20y%3D%276%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%272%27%20y%3D%276%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23fff3d6%27/%3E%3Crect%20x%3D%273%27%20y%3D%276%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%238d837b%27/%3E%3Crect%20x%3D%274%27%20y%3D%276%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%238d837b%27/%3E%3Crect%20x%3D%275%27%20y%3D%276%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%238d837b%27/%3E%3Crect%20x%3D%276%27%20y%3D%276%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%277%27%20y%3D%276%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23ffd45c%27/%3E%3Crect%20x%3D%278%27%20y%3D%276%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23ffd45c%27/%3E%3Crect%20x%3D%279%27%20y%3D%276%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23d98b22%27/%3E%3Crect%20x%3D%2710%27%20y%3D%276%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%2711%27%20y%3D%276%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%271%27%20y%3D%277%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%272%27%20y%3D%277%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23fff3d6%27/%3E%3Crect%20x%3D%273%27%20y%3D%277%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23fff3d6%27/%3E%3Crect%20x%3D%274%27%20y%3D%277%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23fff3d6%27/%3E%3Crect%20x%3D%275%27%20y%3D%277%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%276%27%20y%3D%277%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23ffd45c%27/%3E%3Crect%20x%3D%277%27%20y%3D%277%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23ffd45c%27/%3E%3Crect%20x%3D%278%27%20y%3D%277%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23d98b22%27/%3E%3Crect%20x%3D%279%27%20y%3D%277%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%2710%27%20y%3D%277%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23fff3d6%27/%3E%3Crect%20x%3D%2711%27%20y%3D%277%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%271%27%20y%3D%278%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%272%27%20y%3D%278%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23fff3d6%27/%3E%3Crect%20x%3D%273%27%20y%3D%278%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%238d837b%27/%3E%3Crect%20x%3D%274%27%20y%3D%278%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%275%27%20y%3D%278%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23ffd45c%27/%3E%3Crect%20x%3D%276%27%20y%3D%278%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23ffd45c%27/%3E%3Crect%20x%3D%277%27%20y%3D%278%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23d98b22%27/%3E%3Crect%20x%3D%278%27%20y%3D%278%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%279%27%20y%3D%278%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%238d837b%27/%3E%3Crect%20x%3D%2710%27%20y%3D%278%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23fff3d6%27/%3E%3Crect%20x%3D%2711%27%20y%3D%278%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%271%27%20y%3D%279%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%272%27%20y%3D%279%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23fff3d6%27/%3E%3Crect%20x%3D%273%27%20y%3D%279%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23fff3d6%27/%3E%3Crect%20x%3D%274%27%20y%3D%279%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%275%27%20y%3D%279%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23d9bf8c%27/%3E%3Crect%20x%3D%276%27%20y%3D%279%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23d98b22%27/%3E%3Crect%20x%3D%277%27%20y%3D%279%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%278%27%20y%3D%279%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23fff3d6%27/%3E%3Crect%20x%3D%279%27%20y%3D%279%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23fff3d6%27/%3E%3Crect%20x%3D%2710%27%20y%3D%279%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23fff3d6%27/%3E%3Crect%20x%3D%2711%27%20y%3D%279%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%271%27%20y%3D%2710%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%272%27%20y%3D%2710%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23fff3d6%27/%3E%3Crect%20x%3D%273%27%20y%3D%2710%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23fff3d6%27/%3E%3Crect%20x%3D%274%27%20y%3D%2710%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%275%27%20y%3D%2710%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%276%27%20y%3D%2710%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%277%27%20y%3D%2710%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23fff3d6%27/%3E%3Crect%20x%3D%278%27%20y%3D%2710%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23fff3d6%27/%3E%3Crect%20x%3D%279%27%20y%3D%2710%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23fff3d6%27/%3E%3Crect%20x%3D%2710%27%20y%3D%2710%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23fff3d6%27/%3E%3Crect%20x%3D%2711%27%20y%3D%2710%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%271%27%20y%3D%2711%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%272%27%20y%3D%2711%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23fff3d6%27/%3E%3Crect%20x%3D%273%27%20y%3D%2711%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%238d837b%27/%3E%3Crect%20x%3D%274%27%20y%3D%2711%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%238d837b%27/%3E%3Crect%20x%3D%275%27%20y%3D%2711%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%238d837b%27/%3E%3Crect%20x%3D%276%27%20y%3D%2711%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%238d837b%27/%3E%3Crect%20x%3D%277%27%20y%3D%2711%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%238d837b%27/%3E%3Crect%20x%3D%278%27%20y%3D%2711%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%238d837b%27/%3E%3Crect%20x%3D%279%27%20y%3D%2711%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%238d837b%27/%3E%3Crect%20x%3D%2710%27%20y%3D%2711%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23fff3d6%27/%3E%3Crect%20x%3D%2711%27%20y%3D%2711%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%271%27%20y%3D%2712%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%272%27%20y%3D%2712%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23fff3d6%27/%3E%3Crect%20x%3D%273%27%20y%3D%2712%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23fff3d6%27/%3E%3Crect%20x%3D%274%27%20y%3D%2712%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23fff3d6%27/%3E%3Crect%20x%3D%275%27%20y%3D%2712%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23fff3d6%27/%3E%3Crect%20x%3D%276%27%20y%3D%2712%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23fff3d6%27/%3E%3Crect%20x%3D%277%27%20y%3D%2712%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23fff3d6%27/%3E%3Crect%20x%3D%278%27%20y%3D%2712%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23fff3d6%27/%3E%3Crect%20x%3D%279%27%20y%3D%2712%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23fff3d6%27/%3E%3Crect%20x%3D%2710%27%20y%3D%2712%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23fff3d6%27/%3E%3Crect%20x%3D%2711%27%20y%3D%2712%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%271%27%20y%3D%2713%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%272%27%20y%3D%2713%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23d9bf8c%27/%3E%3Crect%20x%3D%273%27%20y%3D%2713%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23d9bf8c%27/%3E%3Crect%20x%3D%274%27%20y%3D%2713%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23d9bf8c%27/%3E%3Crect%20x%3D%275%27%20y%3D%2713%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23d9bf8c%27/%3E%3Crect%20x%3D%276%27%20y%3D%2713%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23d9bf8c%27/%3E%3Crect%20x%3D%277%27%20y%3D%2713%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23d9bf8c%27/%3E%3Crect%20x%3D%278%27%20y%3D%2713%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23d9bf8c%27/%3E%3Crect%20x%3D%279%27%20y%3D%2713%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%23d9bf8c%27/%3E%3Crect%20x%3D%2710%27%20y%3D%2713%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%271%27%20y%3D%2714%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%272%27%20y%3D%2714%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%273%27%20y%3D%2714%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%274%27%20y%3D%2714%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%275%27%20y%3D%2714%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%276%27%20y%3D%2714%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%277%27%20y%3D%2714%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%278%27%20y%3D%2714%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%279%27%20y%3D%2714%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3Crect%20x%3D%2710%27%20y%3D%2714%27%20width%3D%271%27%20height%3D%271%27%20fill%3D%27%231d0f06%27/%3E%3C/svg%3E", "Sounds": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAYAAADDPmHLAAAB30lEQVR42u3dsU0DMRSA4TuUMRCUDEGFlAGomIQKUaJUTEJFRxOJCnaADsQeYQIs+WFbjv19bUSUhB9bT74cywIAAAAAwODWEd/Ux+vjIfJzF1e362wBnPgbmJsABIAAEAACYEKbEUe97fVd8eeMjoi9j6RWAFsAAkAACAABYAwcYNT7frv587Gzy6dpR1IrAAJAAAgAASAAMi8KjZ5sRUVHvZTUGLh/3i29vL+U1OvMHRGtALYABIAAEAACYDabnFEvOrZERUe9YxnZUo+1+qytALYABIAAEAACYPoxcISR7fPlvfhzRke21GPR08fUc+ZeTGoFsAUgAASAABAAxsAazhMnW1+7o/igUhdb1jhBbXVSaAWwBSAABIAAEADGwBqOZNSzAiAABIAAEAACQAAIAAEgAASAABAAQyl2Gljj+3g9aX3rHLeIQQAIAAEgAARA52Pg9uGn+Ivb359280HV+I5f+HPxDyOwBSAABIAAEADlxsDorVBaj16tR8Qa41zrf8BhBUAACAABIAAEQOZpYO5J039FL8SsMSL2dKfQkr8HK4AtAAEgAASAADAGdqT16NX6dfYwclsBbAEIAAEgAATAbNYR31Tvo5cVAAEgAASAABAAAAAAAAAAdfwCSVOKb3Xtn6gAAAAASUVORK5CYII="};PICS.note=PICS.Notes;
function pix(n,size){if(PICS[n]){const g=new Image();g.className='pix pic';g.dataset.n=n;g.src=PICS[n];g.alt='';const z=(size>16?44:20)+'px';g.style.cssText='width:'+z+';height:'+z+';object-fit:contain;filter:none';return g}const t=document.createElement('template');const p=ART[n].split(',').map((r,y)=>[...parseInt(r,16).toString(2).padStart(8,'0')].map((v,x)=>v==='1'?'M'+x+' '+y+'h1v1h-1z':'').join('')).join('');t.innerHTML='<svg class="pix" viewBox="0 0 8 8" width="'+size+'" height="'+size+'" shape-rendering="crispEdges" fill="currentColor" aria-hidden="true"><path d="'+p+'"/></svg>';return t.content.firstChild}
document.querySelectorAll('[data-i]').forEach(e=>e.prepend(pix(e.dataset.i,16)));
const label=(b,n,t)=>b.replaceChildren(pix(n,16),t);
const $=s=>document.querySelector(s),cats=['All','Photos','Videos','Docs','Notes','Sounds','Links'],icons={Photos:'🖼️',Videos:'🎬',Docs:'📄',Notes:'📜',Sounds:'🔊'};
let db,items=[],tab='All',urls=[],ac,muted=false,extra=0;
try{extra=Number(localStorage.getItem('extraSlots'))||0}catch(e){}
const el=(t,p)=>Object.assign(document.createElement(t),p);
const say=m=>$('#stats').textContent=m;
function sound(notes){
  if(navigator.vibrate)navigator.vibrate(12);
  if(muted)return;
  try{
    try{if(navigator.audioSession&&!document.querySelector('audio,video'))navigator.audioSession.type='ambient'}catch(x){}
    if(ac&&ac.state!=='running'){ac.close().catch(()=>{});ac=null}
    ac=ac||new(window.AudioContext||window.webkitAudioContext)();ac.resume();
    notes.forEach((f,n)=>{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+n*.07;o.type='square';o.frequency.value=f;g.gain.setValueAtTime(.08,t);g.gain.exponentialRampToValueAtTime(.001,t+.09);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+.1)});
  }catch(e){}
}
document.addEventListener('click',e=>{
  const b=e.target.closest('button,.btn');
  if(b&&(b.id==='intro'||b.id==='mute'||b.id==='closeapp'))return;
  if(!b||e.target.tagName==='INPUT')return;
  const t=b.textContent;
  sound(b.closest('nav')?[440,554]:b.classList.contains('slot')?[330,495]:b.id==='backup'?[392,523,659]:b.id==='more'?[262,330,392,523]:b.id==='less'?[523,392,330,262]:b.id==='note'?[587,740]:b.classList.contains('btn')?[392,523]:t==='Close'?[330,196]:t==='Export'?[494,659,988]:t==='Delete'?[175,131]:[220]);
},true);
const req=indexedDB.open('inventory',1);
req.onupgradeneeded=()=>req.result.createObjectStore('items',{keyPath:'id'});
req.onsuccess=()=>{db=req.result;load()};
req.onerror=()=>say('Storage is blocked. Turn off Private Browsing.');
function write(fn){return new Promise((ok,no)=>{if(!db)return no();const t=db.transaction('items','readwrite');fn(t.objectStore('items'));t.oncomplete=ok;t.onabort=no})}
function load(){const r=db.transaction('items').objectStore('items').getAll();r.onsuccess=()=>{items=r.result.map(i=>i.cat==='Projects'?{...i,cat:!i.blob?'Notes':i.blob.type.startsWith('image/')?'Photos':i.blob.type.startsWith('video/')?'Videos':i.blob.type.startsWith('audio/')?'Sounds':'Docs'}:i);draw()}}
// What a slot shows: the nickname, or the file name without its ending
const plain=n=>n.replace(/\.(png|jpe?g|gif|webp|heic|svg|mp4|mov|m4v|webm|mp3|m4a|wav|aac|ogg|flac|pdf|docx?|xlsx?|pptx?|txt|html?|zip|json|csv)$/i,'');
const shown=i=>i.nick||plain(i.name);
function draw(){
  const old=urls;urls=[];setTimeout(()=>old.forEach(u=>URL.revokeObjectURL(u)),3000);
  const mb=items.reduce((n,i)=>n+(i.blob?i.blob.size:i.text.length),0)/1048576;
  say(items.length+' items, '+mb.toFixed(1)+' MB saved');
  $('#tabs').replaceChildren(...cats.map(c=>{const b=el('button',{textContent:c==='Docs'?'Files':c,onclick:()=>{tab=c;draw()}});b.setAttribute('aria-pressed',c===tab);return b}));
  const q=$('#search').value.toLowerCase();
  $('#grid').classList.toggle('linklist',tab==='Links');document.body.classList.toggle('links',tab==='Links');document.body.classList.toggle('notes',tab==='Notes');$('#grid').classList.toggle('linklist',tab==='Links');$('#grid').classList.toggle('notegrid',tab==='Notes');
  if(tab==='Links'){drawLinks(q);mark();return}
  if(tab==='Notes'){drawNotes(q);mark();return}
  const slots=items.filter(i=>(tab==='All'?i.cat!=='Links':i.cat===tab)&&(i.name+' '+(i.nick||'')).toLowerCase().includes(q)).sort((a,b)=>b.id.localeCompare(a.id)).map((i,n)=>{
    const b=el('button',{className:'slot '+i.cat,onclick:()=>{if(held)return;picked.size?toggle(i.id):view(i)}});b.dataset.id=i.id;holdable(b,i.id);b.setAttribute('aria-label',shown(i));b.style.animationDelay=Math.min(n,16)*25+'ms';
    if(i.blob&&i.blob.type.startsWith('image/')){b.append(thumb(i))}else b.append(pix(i.cat,32));
    b.append(el('small',{textContent:shown(i)}));return b});
  while(slots.length<20+extra||slots.length%4)slots.push(el('div',{className:'slot'}));
  $('#grid').replaceChildren(...slots);
  mark();
}
const newId=()=>Date.now()+'-'+Math.random().toString(36).slice(2);
$('#more').onclick=()=>{extra+=4;try{localStorage.setItem('extraSlots',extra)}catch(e){}draw()};
$('#less').onclick=()=>{
  if(extra<=0){say('Already at the starting 20 slots.');return}
  const need=Math.max(0,Math.ceil((items.filter(i=>i.cat!=='Links').length-20)/4)*4);
  if(extra-4<need){say('Those slots are in use. Delete or move items first.');return}
  extra-=4;try{localStorage.setItem('extraSlots',extra)}catch(e){}draw()};

function toB64(blob){return new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(String(r.result).split(',')[1]||'');r.onerror=no;r.readAsDataURL(blob)})}
function fromB64(b64,type){const bin=atob(b64),u=new Uint8Array(bin.length);for(let k=0;k<bin.length;k++)u[k]=bin.charCodeAt(k);return new Blob([u],{type})}
$('#backup').onclick=async()=>{
  const btn=$('#backup');
  if(!items.length){say('Nothing to back up yet.');return}
  if(!await ask('Back up everything in Inventory into one file?'))return;
  btn.textContent='Packing…';say('Making backup…');
  let f;
  try{
    const out=[];
    for(const i of items){
      const o={id:i.id,name:i.name,nick:i.nick,cat:i.cat};
      if(i.blob){o.type=i.blob.type;o.data=await toB64(i.blob)}else o.text=i.text;
      out.push(o);
    }
    f=new File([JSON.stringify({app:'inventory',v:1,extra,items:out})],'inventory-backup.json',{type:'application/json'});
  }catch(x){label(btn,'down','Backup');say('Backup failed: '+(x&&x.message?x.message:'unknown error'));return}
  label(btn,'down','Backup');
  const d=$('#dlg'),msg=el('p',{textContent:'Backup is ready. Save it to your Files?',role:'status'});
  const close=()=>{d.close();d.replaceChildren()};
  const sure=el('button',{textContent:'Sure',onclick:async()=>{
    try{
      if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f]});say('Backup sent. Check Files.')}
      else{const url=URL.createObjectURL(f);el('a',{href:url,download:f.name}).click();setTimeout(()=>URL.revokeObjectURL(url),60000);say('Backup downloaded.')}
      close();
    }catch(x){msg.textContent=x.name==='AbortError'?'Not saved. Tap Sure to try again.':'Could not open the save screen: '+x.message}
  }});
  const row=el('div',{className:'row'});row.append(sure,el('button',{textContent:'Close',onclick:close}));
  d.oncancel=e=>{e.preventDefault();close()};
  d.replaceChildren(msg,row);d.showModal();
};
$('#restore').onchange=async e=>{
  const f=e.target.files[0];e.target.value='';if(!f)return;
  let data;const good=[];let bad=0;
  try{
    data=JSON.parse(await f.text());
    if(data.app!=='inventory'||!Array.isArray(data.items))throw 0;
  }catch(x){say('That is not a valid Inventory backup.');return}
  const have=new Set(items.map(i=>i.id));
  for(const o of data.items){
    try{
      if(!o||typeof o.id!=='string'||!o.id||typeof o.name!=='string')throw 0;
      if(have.has(o.id))continue;
      const item={id:o.id,name:o.name,cat:cats.includes(o.cat)&&o.cat!=='All'?o.cat:'Docs'};
      if(typeof o.nick==='string')item.nick=o.nick;
      if(typeof o.data==='string')item.blob=fromB64(o.data,o.type);
      else if(o.data===undefined&&(o.text===undefined||typeof o.text==='string'))item.text=o.text||'';
      else throw 0;
      good.push(item);have.add(o.id);
    }catch(x){bad++}
  }
  try{
    if(good.length)await write(s=>good.forEach(i=>s.put(i)));
  }catch(x){say('Nothing was restored. Your storage may be full.');return}
  if(Number.isInteger(data.extra)&&data.extra>extra&&data.extra<=10000){extra=data.extra;try{localStorage.setItem('extraSlots',extra)}catch(x){}}
  if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{});
  load();setTimeout(()=>say('Restored '+good.length+' items.'+(bad?' Skipped '+bad+' damaged.':'')),150);
};
$('#search').oninput=()=>draw();
$('#mute').onclick=()=>{muted=!muted;try{localStorage.setItem('muted',muted?'1':'')}catch(e){}if(muted&&ac){ac.close().catch(()=>{});ac=null}$('#mute').innerHTML=muted?'<svg viewBox="0 0 12 10" width="30" height="25" shape-rendering="crispEdges" fill="#ffd45c" aria-hidden="true"><path d="M0 3h3v4H0zM3 2h1v6H3zM4 1h1v8H4zM5 0h1v10H5z"/><path fill="#f2685f" d="M7 3h1v1H7zM8 4h1v1H8zM9 5h1v1H9zM10 6h1v1h-1zM10 3h1v1h-1zM9 4h1v1H9zM8 5h1v1H8zM7 6h1v1H7z"/></svg>':'<svg viewBox="0 0 12 10" width="30" height="25" shape-rendering="crispEdges" fill="#ffd45c" aria-hidden="true"><path d="M0 3h3v4H0zM3 2h1v6H3zM4 1h1v8H4zM5 0h1v10H5z"/><path d="M7 3h1v4H7zM9 1h1v2H9zM10 3h1v4h-1zM9 7h1v2H9z"/></svg>'};
// Add files: offer new names first, or keep the originals
function askNames(files){
  return new Promise(done=>{
    const d=$('#dlg'),list=el('div',{className:'names'});
    const rows=files.map(f=>{
      const input=el('input',{className:'nickbox',placeholder:'Give it a nickname (optional)',ariaLabel:'Nickname for '+f.name}),label=el('label',{textContent:'Original: '+f.name});
      label.append(input);list.append(label);
      return()=>input.value.trim();
    });
    const end=v=>{d.close();d.replaceChildren();done(v)};
    const keep=el('button',{textContent:'Skip',autofocus:true,onclick:()=>end(files.map(()=>''))});
    const rename=el('button',{textContent:'Save',onclick:()=>end(rows.map(r=>r()))});
    const cancel=el('button',{textContent:'Cancel',onclick:()=>end(null)});
    const row=el('div',{className:'row'});row.append(rename,keep,cancel);
    d.oncancel=e=>{e.preventDefault();end(null)};
    d.replaceChildren(list,row);d.showModal();
  });
}
$('#file').onchange=async e=>{
  const files=[...e.target.files];e.target.value='';if(!files.length)return;
  picked.clear();mark();
  // Videos: ask sound or video first, before any nicknames
  const toSound=[];
  for(const [n,f] of files.entries())if(f.type.startsWith('video/')){
    toSound[n]=await askSound(f.name);
    if(toSound[n]===null)return;
  }
  const names=await askNames(files);if(!names)return;
  let failed=0;const noSound=[];
  if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{});
  for(const [n,f] of files.entries()){
    say('Saving '+(names[n]||f.name)+'…');
    let blob=f,title=f.name;
    if(toSound[n]){
      say('Converting '+title+'…');
      try{blob=await toM4a(f);title=title.replace(/\.(mp4|mov|m4v)$/i,'')+'.m4a'}catch(x){noSound.push(x.message)}
    }
    let cat=blob.type.startsWith('image/')?'Photos':blob.type.startsWith('video/')?'Videos':(blob.type.startsWith('audio/')||/\.(mp3|wav|m4a|aac|ogg|oga|flac|caf|aif|aiff|opus)$/i.test(f.name))?'Sounds':'Docs';
    try{await write(s=>s.put({id:newId(),name:title,nick:names[n],blob,cat}))}catch(x){failed++}
  }
  tab='All';load();
  if(failed)setTimeout(()=>say(failed+' file(s) were NOT saved. Your storage may be full. Keep the originals.'),100);
  else sound([523,659,784]);
  if(noSound.length)setTimeout(()=>say('Kept as video: '+noSound[0]+'.'),150);
};

// Hold an item to select it, then tap others
const picked=new Set();
let held=false,sureAll=false;
function holdable(b,id){
  let timer,x,y;
  const stop=()=>clearTimeout(timer);
  b.onpointerdown=e=>{held=false;stop();x=e.clientX;y=e.clientY;timer=setTimeout(()=>{held=true;sound([660,880]);if(!picked.has(id))toggle(id)},450)};
  b.onpointermove=e=>{if(Math.hypot(e.clientX-x,e.clientY-y)>10)stop()};
  b.onpointerup=b.onpointercancel=b.onpointerleave=stop;
  b.oncontextmenu=e=>e.preventDefault();
}
function toggle(id){picked.has(id)?picked.delete(id):picked.add(id);mark()}
const chosen=()=>items.filter(i=>picked.has(i.id));
const count=el('p',{role:'status'});
const barBtn=(t,fn)=>el('button',{textContent:t,onclick:fn});
const allBtn=barBtn('Select all',()=>{document.querySelectorAll('#grid button.slot').forEach(b=>picked.add(b.dataset.id));mark()});
const expBtn=barBtn('Export',exportPicked),delBtn=barBtn('Delete',deletePicked);
const bar=el('div',{id:'bar',hidden:true});
const barRow=el('div',{className:'row'});barRow.append(allBtn,expBtn,delBtn,barBtn('Cancel',()=>{picked.clear();mark()}));
bar.append(count,barRow);document.body.append(bar);
function mark(){
  for(const id of picked)if(!items.some(i=>i.id===id))picked.delete(id);
  let shown=0;
  document.querySelectorAll('#grid button.slot').forEach(b=>{const on=picked.has(b.dataset.id);b.classList.toggle('picked',on);b.setAttribute('aria-pressed',on);if(on)shown++});
  sureAll=false;delBtn.textContent='Delete';
  bar.hidden=!picked.size;document.body.classList.toggle('selecting',!!picked.size);
  count.textContent=picked.size+' selected'+(picked.size>shown?' ('+(picked.size-shown)+' not in this view)':'');
}
async function exportPicked(){
  const used=new Set();
  const files=chosen().map(i=>{
    let name=i.cat==='Links'?(i.nick||'link').replace(/[\\/:*?"<>|]/g,'-'):i.name||'file';
    if(!i.blob&&!name.endsWith('.txt'))name+='.txt';
    const dot=name.lastIndexOf('.'),base=dot>0?name.slice(0,dot):name,ext=dot>0?name.slice(dot):'';
    for(let n=2;used.has(name.toLowerCase());n++)name=base+' ('+n+')'+ext;
    used.add(name.toLowerCase());
    return new File([i.blob||i.text],name,{type:i.blob?i.blob.type:'text/plain'});
  });
  if(navigator.canShare&&navigator.canShare({files})){
    try{await navigator.share({files})}catch(x){if(x.name!=='AbortError')count.textContent='Export failed. Try fewer items.'}
  }else for(const f of files){const url=URL.createObjectURL(f);el('a',{href:url,download:f.name}).click();setTimeout(()=>URL.revokeObjectURL(url),60000)}
}
async function deletePicked(){
  if(!sureAll){sureAll=true;delBtn.textContent='Delete '+picked.size+'?';return}
  const ids=[...picked];
  try{await write(s=>ids.forEach(id=>s.delete(id)));sound([200,120]);picked.clear();mark();load()}
  catch(x){count.textContent='Could not delete.'}
}
$('#closeapp').onclick=()=>window.closeChest();
function view(i){
  const d=$('#dlg'),name=el('input',{value:i.blob?i.nick||'':i.name,placeholder:i.blob?'Nickname':'Name',ariaLabel:i.blob?'Nickname':'Name'}),original=i.blob?el('p',{className:'original',textContent:'Original: '+i.name}):'',cat=el('select',{ariaLabel:'Category'}),msg=el('p',{role:'status'});
  cat.append(...cats.slice(1).filter(c=>c!=='Links').map(c=>el('option',{value:c,textContent:c==='Docs'?'Files':c})));cat.value=i.cat;
  let media,text,u;
  if(i.blob){
    u=URL.createObjectURL(i.blob);const t=i.blob.type;
    media=t.startsWith('image/')?el('img',{src:u,alt:i.name}):t.startsWith('video/')?el('video',{src:u,controls:true,playsInline:true}):(t.startsWith('audio/')||i.cat==='Sounds')?memAudio(i.blob,msg):el('p',{textContent:'Tap Export to open this file in another app.'});
  }else media=text=el('textarea',{value:i.text,rows:9,ariaLabel:'Note text'});
  const close=()=>{d.close();d.replaceChildren();if(u)setTimeout(()=>URL.revokeObjectURL(u),2000)};
  const btn=(l,fn)=>el('button',{textContent:l,onclick:fn});
  const save=btn('Save',async()=>{
    if(save.disabled)return;save.disabled=del.disabled=true;msg.textContent='Saving…';await new Promise(r=>setTimeout(r,30));
    const item={...i,cat:cat.value};if(i.blob)item.nick=name.value.trim();else item.name=name.value.trim()||'Untitled';if(text)item.text=text.value;
    try{if(item.blob)item.blob=new Blob([await item.blob.arrayBuffer()],{type:item.blob.type});await write(s=>s.put(item));sound([523,784]);close();load()}catch(x){save.disabled=del.disabled=false;msg.textContent='Not saved. Storage may be full.'}
  });
  const exp=btn('Export',async()=>{
    let fname=i.blob?i.name:name.value.trim()||'file';
    if(text&&!fname.endsWith('.txt'))fname+='.txt';
    else if(i.blob&&!fname.includes('.')&&i.name.includes('.'))fname+=i.name.slice(i.name.lastIndexOf('.'));
    const f=new File([i.blob||text.value],fname,{type:i.blob?i.blob.type:'text/plain'});
    if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f]})}catch(x){if(x.name!=='AbortError')msg.textContent='Export failed.'}}
    else{const url=URL.createObjectURL(f);el('a',{href:url,download:fname}).click();setTimeout(()=>URL.revokeObjectURL(url),60000)}
  });
  let sure=false;
  const del=btn('Delete',async()=>{
    if(!sure){sure=true;del.textContent='Sure?';return}
    try{await write(s=>s.delete(i.id));sound([200,120]);close();load()}catch(x){msg.textContent='Could not delete.'}
  });
  const row=el('div',{className:'row'});const shut=btn('Close',close);shut.autofocus=true;row.append(save,exp,del,shut);
  d.oncancel=e=>{e.preventDefault();close()};
  d.replaceChildren(name,original,cat,media,row,msg);d.showModal();
  if(i.blob&&media.tagName==='VIDEO')addListen(i,media,msg);
}
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});

// Stop double-tap zoom on iPhone: cancel the quick second tap, then click it ourselves
let lastTap=0,startX=0,startY=0;
document.addEventListener('touchstart',e=>{startX=e.touches[0].clientX;startY=e.touches[0].clientY},{passive:true});
document.addEventListener('touchend',e=>{
  const p=e.changedTouches[0];
  if(Math.hypot(p.clientX-startX,p.clientY-startY)>10){lastTap=0;return}
  const now=Date.now(),quick=now-lastTap<350;lastTap=now;
  if(!quick||!e.cancelable||e.target.closest('input,textarea,select,video,audio'))return;
  e.preventDefault();
  const b=e.target.closest('button,label');if(b)b.click();
},{passive:false});

function ask(text){return new Promise(done=>{
  const d=$('#dlg'),end=v=>{d.close();d.replaceChildren();done(v)};
  const no=el('button',{textContent:'Close',autofocus:true,onclick:()=>end(false)}),row=el('div',{className:'row'});
  row.append(el('button',{textContent:'OK',onclick:()=>end(true)}),no);
  d.oncancel=e=>{e.preventDefault();end(false)};
  d.replaceChildren(el('p',{textContent:text}),row);d.showModal();
})}

// Copy a video's audio track into an .m4a without re-encoding
async function toM4a(file){
  const u32=(a,o)=>new DataView(a.buffer,a.byteOffset).getUint32(o),name=(a,o)=>String.fromCharCode(...a.subarray(o,o+4));
  const bytes=async(o,n)=>new Uint8Array(await file.slice(o,o+n).arrayBuffer());
  let moov;
  for(let o=0;o+8<=file.size;){
    const h=await bytes(o,16);let n=u32(h,0);const t=name(h,4);
    if(n===1)n=u32(h,8)*4294967296+u32(h,12);else if(!n)n=file.size-o;
    if(n<8)break;
    if(t==='moov'){moov=await bytes(o,n);break}
    o+=n;
  }
  if(!moov)throw new Error('unsupported video format');
  const kids=b=>{const r=[];for(let o=8;o+8<=b.length;){const n=u32(b,o);if(n<8)break;r.push({t:name(b,o+4),b:b.subarray(o,o+n)});o+=n}return r};
  const get=(b,...p)=>p.reduce((x,t)=>x&&(kids(x).find(k=>k.t===t)||{}).b,b);
  const trak=kids(moov).filter(k=>k.t==='trak').map(k=>k.b).find(t=>{
    const h=get(t,'mdia','hdlr'),d=get(t,'mdia','minf','stbl','stsd');
    return h&&d&&name(h,16)==='soun'&&['mp4a','alac'].includes(name(d,20))});
  if(!trak)throw new Error('no supported sound in this video');
  const stbl=get(trak,'mdia','minf','stbl'),sz=get(stbl,'stsz'),sc=get(stbl,'stsc'),co=get(stbl,'stco'),co8=get(stbl,'co64'),off=co||co8;
  if(!sz||!sc||!off||!u32(off,12))throw new Error('unsupported video format');
  const fixed=u32(sz,12),parts=[],lens=[];let sample=0,e=0;
  for(let c=0;c<u32(off,12);c++){
    while(e+1<u32(sc,12)&&u32(sc,16+(e+1)*12)<=c+1)e++;
    let len=0;for(let k=u32(sc,20+e*12);k>0;k--,sample++)len+=fixed||u32(sz,20+sample*4);
    const at=co?u32(co,16+c*4):u32(co8,16+c*8)*4294967296+u32(co8,20+c*8);
    if(at+len>file.size)throw new Error('the video looks incomplete');
    // Copy the bytes now: a slice still points at the picked video, which may be gone after the app closes
    const data=new Uint8Array(await file.slice(at,at+len).arrayBuffer());
    if(data.length!==len)throw new Error('could not read the whole video');
    parts.push(data);lens.push(len);
  }
  const box=(t,...body)=>{const n=8+body.reduce((a,b)=>a+b.length,0),r=new Uint8Array(n);new DataView(r.buffer).setUint32(0,n);for(let i=0;i<4;i++)r[4+i]=t.charCodeAt(i);let o=8;for(const b of body){r.set(b,o);o+=b.length}return r};
  const offsets=start=>{const r=new Uint8Array(8+lens.length*4),d=new DataView(r.buffer);d.setUint32(4,lens.length);lens.reduce((at,n,i)=>{d.setUint32(8+i*4,at);return at+n},start);return box('stco',r)};
  const rebuild=(b,start)=>box(name(b,4),...kids(b).filter(k=>k.t!=='tref').map(k=>k.t==='stco'||k.t==='co64'?offsets(start):['mdia','minf','stbl'].includes(k.t)?rebuild(k.b,start):k.b));
  const ftyp=box('ftyp',new TextEncoder().encode('M4A \0\0\0\0M4A mp42isom'));
  const mv=start=>box('moov',get(moov,'mvhd'),rebuild(trak,start));
  const start=ftyp.length+mv(0).length+8,total=lens.reduce((a,b)=>a+b,0),head=new Uint8Array(8);
  new DataView(head.buffer).setUint32(0,total+8);head.set([109,100,97,116],4);
  return new Blob([ftyp,mv(start),head,...parts],{type:'audio/mp4'});
}
function askSound(title){return new Promise(done=>{
  const d=$('#dlg'),end=v=>{d.close();d.replaceChildren();done(v)};
  const row=el('div',{className:'row'});
  row.append(el('button',{textContent:'Convert to sound',onclick:()=>end(true)}),el('button',{textContent:'Keep video',autofocus:true,onclick:()=>end(false)}));
  d.oncancel=e=>{e.preventDefault();end(null)};
  row.classList.add('soundchoice');
  const cancel=el('button',{textContent:'Cancel',onclick:()=>end(null)});cancel.style.cssText='width:100%;margin-top:10px';
  d.replaceChildren(el('p',{className:'soundfile',textContent:title}),el('p',{className:'soundask',textContent:'Convert to M4A sound, or keep the MP4/MOV video?'}),row,cancel);d.showModal();
})}

// iPhone can stall when playing straight from storage, so load the sound into memory first
function memAudio(blob,msg){
  const a=el('audio',{controls:true,preload:'auto',style:'width:100%;margin-top:8px'});
  msg.textContent='Loading sound…';
  blob.arrayBuffer().then(b=>{
    if(!a.isConnected)return;
    const url=URL.createObjectURL(new Blob([b],{type:blob.type||'audio/mp4'}));
    a.src=url;msg.textContent='';
    $('#dlg').addEventListener('close',()=>{a.pause();URL.revokeObjectURL(url)},{once:true});
  }).catch(()=>{msg.textContent='Could not read this sound. Try adding it again.'});
  return a;
}

// Lock pinch zoom (iPhone ignores the viewport setting on its own)
for(const t of ['gesturestart','gesturechange'])document.addEventListener(t,e=>e.preventDefault(),{passive:false});
document.addEventListener('touchmove',e=>{if(e.touches.length>1&&e.cancelable)e.preventDefault()},{passive:false});

// iPhone can leave button sounds silent after leaving the app, so drop the old audio and make a new one on the next tap
const resetSound=()=>{if(ac){ac.close().catch(()=>{});ac=null}};
document.addEventListener('visibilitychange',resetSound);
window.addEventListener('pageshow',resetSound);

// Let button sounds mix with Spotify and other music; only playing your own sound or video takes over
const audioMode=t=>{try{if(navigator.audioSession)navigator.audioSession.type=t}catch(e){}};
audioMode('ambient');
document.addEventListener('play',()=>audioMode('playback'),true);
for(const t of ['pause','ended','close'])document.addEventListener(t,()=>audioMode('ambient'),true);

// Full-screen photo viewer: pinch or double-tap to zoom, drag to move
function fullPhoto(src,alt){
  const v=el('dialog',{className:'viewer'}),img=el('img',{src,alt,draggable:false}),pts=new Map();
  let z=1,x=0,y=0,dist=0,last=0,down=null;
  const show=()=>{z=Math.min(6,Math.max(1,z));const mx=(z-1)*img.clientWidth/2,my=(z-1)*img.clientHeight/2;x=Math.max(-mx,Math.min(mx,x));y=Math.max(-my,Math.min(my,y));img.style.transform='translate('+x+'px,'+y+'px) scale('+z+')'};
  const gap=()=>{const [a,b]=[...pts.values()];return Math.hypot(a.x-b.x,a.y-b.y)};
  img.onpointerdown=e=>{img.setPointerCapture(e.pointerId);pts.set(e.pointerId,{x:e.clientX,y:e.clientY});if(pts.size===2){dist=gap();down=null}else down={x:e.clientX,y:e.clientY}};
  img.onpointermove=e=>{
    const p=pts.get(e.pointerId);if(!p)return;
    const dx=e.clientX-p.x,dy=e.clientY-p.y;p.x=e.clientX;p.y=e.clientY;
    if(pts.size===2){const g=gap();if(dist)z*=g/dist;dist=g}else{x+=dx;y+=dy}
    show();
  };
  img.onpointerup=e=>{
    pts.delete(e.pointerId);dist=0;
    if(down&&Math.hypot(e.clientX-down.x,e.clientY-down.y)<10){const now=Date.now();if(now-last<300){z=z>1?1:2.5;x=y=0;show();last=0}else last=now}
    down=null;
  };
  img.onpointercancel=e=>{pts.delete(e.pointerId);dist=0;down=null};
  const end=()=>{v.close();v.remove()};
  v.oncancel=e=>{e.preventDefault();end()};
  v.append(img,el('button',{textContent:'Close',onclick:end}));
  document.body.append(v);v.showModal();
}
document.addEventListener('click',e=>{const i=e.target.closest('#dlg img:not(.pix)');if(i)fullPhoto(i.src,i.alt)});

// Storage meter: your items compared with the space the browser allows this app
const meter=el('div',{id:'meter',hidden:true}),hearts=el('div',{className:'cells'}),meterText=el('p');
for(let n=0;n<20;n++)hearts.append(el('i'));
meter.append(hearts,meterText);$('#stats').after(meter);
const size=n=>n>=1073741824?(n/1073741824).toFixed(1)+' GB':(n/1048576).toFixed(1)+' MB';
async function showMeter(){
  if(!navigator.storage||!navigator.storage.estimate)return;
  try{
    const {quota}=await navigator.storage.estimate();if(!quota)return;
    const used=items.reduce((t,i)=>t+(i.blob?i.blob.size:new Blob([i.text||'']).size),0),part=used/quota;
    const lit=used?Math.min(20,Math.max(1,Math.round(part*20))):0;
    [...hearts.children].forEach((c,n)=>c.className=n<lit?'on':'');
    meter.dataset.level=part>.85?'full':part>.6?'warn':'ok';
    meterText.textContent='Storage: '+size(used)+' of about '+size(quota);
    meter.hidden=false;
  }catch(e){}
}
const drawSlots=draw;draw=function(){drawSlots();showMeter()};
showMeter();

// Listen: play only a video's sound, which iPhone is more likely to keep playing outside the app
function addListen(i,video,msg){
  const b=el('button',{textContent:'Listen (sound only)',onclick:async()=>{
    b.disabled=true;video.pause();msg.textContent='Getting the sound ready…';
    try{
      // Some videos can't be converted; the sound player can usually play the video file itself
      let audio;try{audio=await toM4a(i.blob)}catch(x){audio=new Blob([await i.blob.arrayBuffer()],{type:'audio/mp4'})}
      if(!b.isConnected)return;
      const player=memAudio(audio,msg);b.replaceWith(player);
      player.addEventListener('play',()=>{
        video.pause();
        if('mediaSession'in navigator)navigator.mediaSession.metadata=new MediaMetadata({title:shown(i),artist:'Inventory'});
      });
      video.addEventListener('play',()=>player.pause());
      player.addEventListener('error',()=>{msg.textContent='Your iPhone could not play the sound from this video.'});
    }catch(x){b.disabled=false;msg.textContent='Could not get the sound from this video.'}
  }});
  b.style.cssText='width:100%;margin-top:8px';video.after(b);
}

// Links: long bars in their own tab, never shown under All
function webAddress(v){
  v=v.trim();if(!v||/\s/.test(v))return '';
  try{const u=new URL(/^[a-z][a-z0-9+.-]*:/i.test(v)?v:'https://'+v);return /^https?:$/.test(u.protocol)&&u.hostname.includes('.')?u.href:''}catch(x){return ''}
}
const linkName=i=>i.nick||i.name.replace(/^https?:\/\/(www\.)?/,'').replace(/\/$/,'');
function drawLinks(q){
  const add=el('button',{className:'addlink',textContent:'+ Add link',onclick:()=>editLink({id:newId(),cat:'Links',name:'',text:'',nick:''})});
  const rows=items.filter(i=>i.cat==='Links'&&(i.name+' '+(i.nick||'')).toLowerCase().includes(q)).sort((a,b)=>b.id.localeCompare(a.id)).flatMap(i=>{
    const open=el('button',{className:'slot linkrow',onclick:()=>{
      if(held)return;if(picked.size)return toggle(i.id);
      const url=webAddress(i.name);
      if(url)el('a',{href:url,target:'_blank',rel:'noopener noreferrer'}).click();else say('That link is not a web address.');
    }});
    open.dataset.id=i.id;holdable(open,i.id);open.append(el('b',{textContent:linkName(i)}),el('span',{textContent:i.name}));
    return[open,el('button',{className:'editlink',textContent:'Edit',ariaLabel:'Edit '+linkName(i),onclick:()=>editLink(i)})];
  });
  $('#grid').replaceChildren(add,...rows);
}
function editLink(i){
  const d=$('#dlg'),url=el('input',{value:i.name,placeholder:'Paste the link',ariaLabel:'Link',inputMode:'url',autocapitalize:'off',spellcheck:false}),
    nick=el('input',{value:i.nick||'',placeholder:'Nickname (optional)',ariaLabel:'Nickname'}),msg=el('p',{role:'status'});
  const close=()=>{d.close();d.replaceChildren()};
  const save=el('button',{textContent:'Save',onclick:async()=>{
    const address=webAddress(url.value);if(!address){msg.textContent='Enter a web address, like youtube.com';return}
    try{await write(s=>s.put({id:i.id,cat:'Links',name:address,text:address,nick:nick.value.trim()}));close();tab='Links';load()}
    catch(x){msg.textContent='Could not save the link.'}
  }});
  const row=el('div',{className:'row'});row.append(save);
  if(i.name){
    let sure=false;const del=el('button',{textContent:'Delete',onclick:async()=>{
      if(!sure){sure=true;del.textContent='Sure?';return}
      try{await write(s=>s.delete(i.id));close();load()}catch(x){msg.textContent='Could not delete.'}
    }});row.append(del);
  }
  row.append(el('button',{textContent:'Close',autofocus:true,onclick:close}));
  d.oncancel=null;d.replaceChildren(url,nick,row,msg);d.showModal();
}

// remember the speaker setting, so a muted app never touches audio and music keeps playing
try{if(localStorage.getItem('muted')){muted=false;$('#mute').click()}}catch(e){}

// Notes: the same long bars as Links
function drawNotes(q){
  const add=el('button',{className:'addnote',onclick:()=>view({id:newId(),name:'New note',cat:'Notes',text:''})});
  const icon=pix('Notes',20);icon.style.cssText='width:20px;height:20px;object-fit:contain';
  add.append(icon,el('span',{textContent:'+ New page'}));
  const rows=items.filter(i=>i.cat==='Notes'&&(i.name+' '+(i.nick||'')+' '+(i.text||'')).toLowerCase().includes(q)).sort((a,b)=>b.id.localeCompare(a.id)).map(i=>{
    const b=el('button',{className:'slot notecard',onclick:()=>{if(held)return;picked.size?toggle(i.id):view(i)}});
    b.dataset.id=i.id;holdable(b,i.id);
    b.append(el('b',{textContent:shown(i)}),el('span',{textContent:i.blob?i.name:(i.text||'').trim().split('\n')[0]||'Empty note'}));
    return b;
  });
  $('#grid').replaceChildren(add,...rows);
}

// Small copies of photos for the slots: made once, one at a time, then reused
const thumbs=new Map();let thumbLine=Promise.resolve();
function thumb(i){
  const key=i.id+':'+i.blob.size,img=el('img',{alt:'',decoding:'async'});
  let t=thumbs.get(key);
  if(!t){t=thumbLine.then(()=>makeThumb(i.blob));thumbLine=t.catch(()=>{});thumbs.set(key,t)}
  t.then(url=>img.src=url).catch(()=>thumbs.delete(key));
  return img;
}
async function makeThumb(blob){
  const url=URL.createObjectURL(blob),full=new Image();
  try{
    full.src=url;await full.decode();
    const k=Math.min(1,256/Math.min(full.naturalWidth,full.naturalHeight)),c=document.createElement('canvas');
    c.width=Math.max(1,Math.round(full.naturalWidth*k));c.height=Math.max(1,Math.round(full.naturalHeight*k));
    c.getContext('2d').drawImage(full,0,0,c.width,c.height);
    const small=await new Promise(r=>c.toBlob(r,'image/png'));if(!small)return url;
    URL.revokeObjectURL(url);return URL.createObjectURL(small);
  }catch(e){return url}
}
