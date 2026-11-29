import type { ImageMetadata } from 'astro';
import cpu from '../assets/affiliate/amd-5950x.jpg';
import gpu from '../assets/affiliate/rtx-4080s.jpg';
import ram from '../assets/affiliate/patriot-ddr4.jpg';
import board from '../assets/affiliate/x570-pro.jpg';
import cooler from '../assets/affiliate/nh-u12a.jpg';
import powerSupply from '../assets/affiliate/psu.jpg';
import primarySsd from '../assets/affiliate/ssd-1.jpg';
import secondarySsd from '../assets/affiliate/ssd-2.jpg';
import computerCase from '../assets/affiliate/case.jpg';
import primaryMonitor from '../assets/affiliate/monitor-1.jpg';
import secondaryMonitor from '../assets/affiliate/monitor-2.jpg';
import keyboard from '../assets/affiliate/q1-he.jpg';
import primaryMouse from '../assets/affiliate/mouse.jpg';
import secondaryMouse from '../assets/affiliate/mouse-2.jpg';
import microphone from '../assets/affiliate/mic.jpg';
import headphones from '../assets/affiliate/headphones.jpg';
import multimeter from '../assets/affiliate/multimeter.jpg';
import solderingStation from '../assets/affiliate/soldering-station.jpg';
import oscilloscope from '../assets/affiliate/oscilloscope.jpg';
import benchSupply from '../assets/affiliate/power-supply.jpg';
import printer from '../assets/affiliate/3d-printer.jpg';
import microscope from '../assets/affiliate/microscope.jpg';
import fan from '../assets/affiliate/fan.jpg';
import rotaryTool from '../assets/affiliate/dremel.jpg';
import editor from '../assets/affiliate/video-editor.jpg';
import hotAir from '../assets/affiliate/hot-air.jpg';
import secondaryIron from '../assets/affiliate/soldering-station-2.jpg';
import microIron from '../assets/affiliate/soldering-station-3.jpg';
import hotPlate from '../assets/affiliate/hot-plate.jpg';
import holder from '../assets/affiliate/holder.jpg';
import helpingHands from '../assets/affiliate/helping-hand.jpg';
import calculator from '../assets/affiliate/calculator.jpg';

export interface Item {
  slot: string;
  name: string;
  blurb: string;
  url: string;
  image: ImageMetadata;
}

export type SetupTab = 'pc' | 'lab';

export const setupTitles: Record<SetupTab, string> = {
  pc: 'Components and peripherals',
  lab: 'Tools and equipment',
};

export const affiliate: Record<SetupTab, Item[]> = {
  pc: [
    {
      slot: "CPU",
      name: "AMD Ryzen 9 5950X",
      blurb: "16 cores, 32 threads, up to 4.9 GHz",
      url: "https://amzn.to/47RUEOQ",
      image: cpu,
    },
    {
      slot: "GPU",
      name: "RTX 4080 Super",
      blurb: "MSI Ventus 3X OC, 16 GB GDDR6X",
      url: "https://amzn.to/4etFVMv",
      image: gpu,
    },
    {
      slot: "RAM",
      name: "64 GB DDR4",
      blurb: "Patriot Viper Steel, 2 × 32 GB at 3600 MHz",
      url: "https://amzn.to/3XS3307",
      image: ram,
    },
    {
      slot: "Board",
      name: "ASUS TUF X570-Pro",
      blurb: "TUF Gaming X570-Pro with Wi-Fi 6",
      url: "https://amzn.to/4gQkoz8",
      image: board,
    },
    {
      slot: "Cooler",
      name: "Noctua NH-U12A",
      blurb: "120 mm single-tower CPU cooler",
      url: "https://amzn.to/3XZgiMO",
      image: cooler,
    },
    {
      slot: "PSU",
      name: "XPG Core Reactor II",
      blurb: "1000 W, 80+ Gold, fully modular",
      url: "https://amzn.to/4gQkVkC",
      image: powerSupply,
    },
    {
      slot: "SSD 1",
      name: "Lexar NM790 4 TB",
      blurb: "7400 / 6500 MB/s read / write",
      url: "https://amzn.to/3TWUmAr",
      image: primarySsd,
    },
    {
      slot: "SSD 2",
      name: "XPG S70 4 TB",
      blurb: "7400 / 6800 MB/s read / write",
      url: "https://amzn.to/4dt2Ar6",
      image: secondarySsd,
    },
    {
      slot: "Case",
      name: "Corsair 4000D",
      blurb: "Tempered-glass mid-tower",
      url: "https://amzn.to/3ZMOfmd",
      image: computerCase,
    },
    {
      slot: "Monitor 1",
      name: "Samsung 49\" OLED",
      blurb: "49-inch super ultrawide OLED",
      url: "https://amzn.to/3TY8KbU",
      image: primaryMonitor,
    },
    {
      slot: "Monitor 2",
      name: "Dell 34\" OLED",
      blurb: "34-inch ultrawide OLED",
      url: "https://amzn.to/3N9BbQj",
      image: secondaryMonitor,
    },
    {
      slot: "Keyboard",
      name: "Keychron Q1 HE",
      blurb: "Hall-effect magnetic switches",
      url: "https://amzn.to/3ZKw5kQ",
      image: keyboard,
    },
    {
      slot: "Mouse 1",
      name: "Razer DeathAdder V2 Pro",
      blurb: "20K DPI optical sensor",
      url: "https://amzn.to/4dCkF5Y",
      image: primaryMouse,
    },
    {
      slot: "Mouse 2",
      name: "Logitech G703",
      blurb: "Wireless, 25K sensor",
      url: "https://amzn.to/4eLmtuq",
      image: secondaryMouse,
    },
    {
      slot: "Mic",
      name: "HyperX QuadCast",
      blurb: "USB condenser mic with red LED",
      url: "https://amzn.to/4gJDw1M",
      image: microphone,
    },
    {
      slot: "Ears",
      name: "Sony WH-1000XM5",
      blurb: "Noise-cancelling headphones",
      url: "https://amzn.to/47Tajxk",
      image: headphones,
    },
  ],
  lab: [
    {
      slot: "Meter",
      name: "Extech EX330",
      blurb: "Autoranging multimeter, my go-to",
      url: "https://amzn.to/3Ya3O5Y",
      image: multimeter,
    },
    {
      slot: "Iron",
      name: "Weller WE1010NA",
      blurb: "70 W digital soldering station",
      url: "https://amzn.to/4dHjpig",
      image: solderingStation,
    },
    {
      slot: "Scope",
      name: "Rigol DS1054Z",
      blurb: "4-channel, 50 MHz, 1 GSa/s",
      url: "https://amzn.to/3Ncabzp",
      image: oscilloscope,
    },
    {
      slot: "Bench PSU",
      name: "Korad KA3005P",
      blurb: "30 V, 5 A programmable DC supply",
      url: "https://amzn.to/4esolbZ",
      image: benchSupply,
    },
    {
      slot: "Printer",
      name: "Elegoo Saturn 3",
      blurb: "12K resin 3D printer",
      url: "https://amzn.to/47SkbY8",
      image: printer,
    },
    {
      slot: "Scope cam",
      name: "16 MP microscope",
      blurb: "Coin / PCB inspection camera",
      url: "https://amzn.to/4ewLBFt",
      image: microscope,
    },
    {
      slot: "Fume fan",
      name: "Vivosun 4\" inline",
      blurb: "190 CFM duct fan for solder fumes",
      url: "https://amzn.to/4evNgeG",
      image: fan,
    },
    {
      slot: "Rotary",
      name: "Dremel 3000",
      blurb: "3000-1/24 rotary tool kit",
      url: "https://amzn.to/3Nf0Wyu",
      image: rotaryTool,
    },
    {
      slot: "Editing",
      name: "DaVinci Resolve",
      blurb: "Blackmagic editor keyboard bundle",
      url: "https://amzn.to/3TVKIyf",
      image: editor,
    },
    {
      slot: "Hot air",
      name: "YIHUA 959D",
      blurb: "Digital hot-air rework station",
      url: "https://amzn.to/4dy5mvi",
      image: hotAir,
    },
    {
      slot: "Iron 2",
      name: "Hakko FX888D",
      blurb: "Digital soldering station",
      url: "https://amzn.to/3XX4sCL",
      image: secondaryIron,
    },
    {
      slot: "Iron 3",
      name: "T210 station",
      blurb: "PID-controlled micro soldering",
      url: "https://amzn.to/3Bw1ayV",
      image: microIron,
    },
    {
      slot: "Hot plate",
      name: "850 W hot plate",
      blurb: "Reflow / preheat plate, 110 V",
      url: "https://amzn.to/3ZS68jn",
      image: hotPlate,
    },
    {
      slot: "Holder",
      name: "PCB holder",
      blurb: "Circuit board holder for soldering",
      url: "https://amzn.to/3ZRBw1v",
      image: holder,
    },
    {
      slot: "Hands",
      name: "Helping hands",
      blurb: "Adjustable, with magnifying glass",
      url: "https://amzn.to/3BGizEO",
      image: helpingHands,
    },
    {
      slot: "Calc",
      name: "TI-30XIIS",
      blurb: "Scientific calculator",
      url: "https://amzn.to/3Nf1l3Y",
      image: calculator,
    },
  ],
};
