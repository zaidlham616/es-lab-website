// All the content for the four Arduino projects lives here,
// so each page just pulls its data from this one file.

export type Component = { name: string; desc: string; icon: string };
export type Photo = { src: string; cap: string };

export type Project = {
  id: string;
  kicker: string;
  title: string;
  lead: string;
  photos: Photo[];
  components: Component[];
  solveIntro: string;       // may contain <strong> tags
  solveBullets: string[];   // may contain <strong> tags
  steps: string[];          // empty array = no "how it works" list
  codeFile: string;         // file name shown in the code bar
  codeHtml: string;         // highlighted code (rendered as HTML)
  codeImage?: string;       // if set, show this image instead of code text
  codeNote?: string;        // caption under a code image
  hideCode?: boolean;       // if true, skip the whole code section
  video: string;
  poster: string;
};

const trafficCode = `<span class="cm">// pin numbers — set these to match your wiring</span>
<span class="kw">int</span> rot      = <span class="nm">2</span>;   <span class="cm">// car red</span>
<span class="kw">int</span> gelb     = <span class="nm">3</span>;   <span class="cm">// car yellow</span>
<span class="kw">int</span> grun     = <span class="nm">4</span>;   <span class="cm">// car green</span>
<span class="kw">int</span> green    = <span class="nm">5</span>;   <span class="cm">// pedestrian green</span>
<span class="kw">int</span> reed     = <span class="nm">6</span>;   <span class="cm">// pedestrian red</span>
<span class="kw">int</span> Schalter = <span class="nm">7</span>;   <span class="cm">// button</span>

<span class="kw">void</span> <span class="fn">setup</span>() {
  <span class="fn">pinMode</span>(rot, OUTPUT);
  <span class="fn">pinMode</span>(gelb, OUTPUT);
  <span class="fn">pinMode</span>(grun, OUTPUT);
  <span class="fn">pinMode</span>(green, OUTPUT);
  <span class="fn">pinMode</span>(reed, OUTPUT);
  <span class="fn">pinMode</span>(Schalter, INPUT);
  <span class="fn">digitalWrite</span>(grun, <span class="kw">true</span>);
  <span class="fn">digitalWrite</span>(reed, <span class="kw">true</span>);
  Serial.<span class="fn">begin</span>(<span class="nm">9600</span>);
}

<span class="kw">void</span> <span class="fn">loop</span>() {
  <span class="kw">if</span> (<span class="fn">digitalRead</span>(Schalter)) {
    <span class="fn">digitalWrite</span>(gelb, <span class="kw">true</span>);
    <span class="fn">digitalWrite</span>(grun, <span class="kw">false</span>);
    <span class="fn">delay</span>(<span class="nm">3000</span>);
    <span class="fn">digitalWrite</span>(rot, <span class="kw">true</span>);
    <span class="fn">digitalWrite</span>(gelb, <span class="kw">false</span>);
    <span class="fn">delay</span>(<span class="nm">3000</span>);
    <span class="fn">digitalWrite</span>(green, <span class="kw">true</span>);
    <span class="fn">digitalWrite</span>(reed, <span class="kw">false</span>);
    <span class="fn">delay</span>(<span class="nm">3000</span>);
    <span class="fn">digitalWrite</span>(reed, <span class="kw">true</span>);
    <span class="fn">digitalWrite</span>(green, <span class="kw">false</span>);
    <span class="fn">delay</span>(<span class="nm">3000</span>);
    <span class="fn">digitalWrite</span>(gelb, <span class="kw">true</span>);
    <span class="fn">digitalWrite</span>(rot, <span class="kw">false</span>);
    <span class="fn">delay</span>(<span class="nm">3000</span>);
    <span class="fn">digitalWrite</span>(grun, <span class="kw">true</span>);
    <span class="fn">digitalWrite</span>(gelb, <span class="kw">false</span>);
    <span class="fn">delay</span>(<span class="nm">3000</span>);
  }
}`;

const parkingCode = `<span class="cm">// --- Car parking sensor: ultrasonic (HC-SR04) + buzzer ---</span>

<span class="kw">const int</span> triggerPin = <span class="nm">7</span>;
<span class="kw">const int</span> echoPin    = <span class="nm">6</span>;
<span class="kw">const int</span> buzzerPin  = <span class="nm">4</span>;

<span class="kw">long</span> dauer;
<span class="kw">int</span>  abstand;   <span class="cm">// distance in cm</span>

<span class="kw">void</span> <span class="fn">setup</span>() {
  <span class="fn">pinMode</span>(triggerPin, OUTPUT);
  <span class="fn">pinMode</span>(echoPin, INPUT);
  <span class="fn">pinMode</span>(buzzerPin, OUTPUT);
  Serial.<span class="fn">begin</span>(<span class="nm">9600</span>);
}

<span class="kw">void</span> <span class="fn">loop</span>() {
  <span class="cm">// send the ultrasonic pulse</span>
  <span class="fn">digitalWrite</span>(triggerPin, LOW);
  <span class="fn">delayMicroseconds</span>(<span class="nm">2</span>);
  <span class="fn">digitalWrite</span>(triggerPin, HIGH);
  <span class="fn">delayMicroseconds</span>(<span class="nm">10</span>);
  <span class="fn">digitalWrite</span>(triggerPin, LOW);

  <span class="cm">// measure the echo time</span>
  dauer = <span class="fn">pulseIn</span>(echoPin, HIGH);

  <span class="cm">// convert the time into a distance in cm</span>
  abstand = dauer * <span class="nm">0.034</span> / <span class="nm">2</span>;

  <span class="cm">// show the distance on the Serial Monitor</span>
  Serial.<span class="fn">print</span>(<span class="st">"Abstand: "</span>);
  Serial.<span class="fn">print</span>(abstand);
  Serial.<span class="fn">println</span>(<span class="st">" cm"</span>);

  <span class="cm">// parking-sensor sound: the closer the car, the faster the beep</span>
  <span class="kw">if</span> (abstand &lt; <span class="nm">10</span>) {
    <span class="fn">tone</span>(buzzerPin, <span class="nm">2000</span>);        <span class="cm">// continuous tone</span>
  }
  <span class="kw">else if</span> (abstand &lt; <span class="nm">20</span>) {
    <span class="fn">tone</span>(buzzerPin, <span class="nm">2000</span>);
    <span class="fn">delay</span>(<span class="nm">100</span>);
    <span class="fn">noTone</span>(buzzerPin);
    <span class="fn">delay</span>(<span class="nm">100</span>);              <span class="cm">// fast beeps</span>
  }
  <span class="kw">else if</span> (abstand &lt; <span class="nm">40</span>) {
    <span class="fn">tone</span>(buzzerPin, <span class="nm">2000</span>);
    <span class="fn">delay</span>(<span class="nm">300</span>);
    <span class="fn">noTone</span>(buzzerPin);
    <span class="fn">delay</span>(<span class="nm">300</span>);              <span class="cm">// slow beeps</span>
  }
  <span class="kw">else</span> {
    <span class="fn">noTone</span>(buzzerPin);            <span class="cm">// far away: silent</span>
  }

  <span class="fn">delay</span>(<span class="nm">50</span>);
}`;

const rfidCode = `<span class="cm">#include &lt;SPI.h&gt;</span>
<span class="cm">#include &lt;MFRC522.h&gt;</span>
<span class="cm">#include &lt;Servo.h&gt;</span>

<span class="kw">#define</span> SS_PIN  <span class="nm">10</span>
<span class="kw">#define</span> RST_PIN <span class="nm">9</span>

MFRC522 <span class="fn">mfrc522</span>(SS_PIN, RST_PIN);
Servo schlossServo;

<span class="kw">const int</span> SERVO_PIN = <span class="nm">3</span>;
<span class="kw">const int</span> Licht     = <span class="nm">5</span>;
<span class="kw">const int</span> off       = <span class="nm">7</span>;

<span class="kw">bool</span> lichtAktiv = <span class="kw">false</span>;
<span class="kw">unsigned long</span> unlockStart = <span class="nm">0</span>;
<span class="kw">bool</span> lockActive = <span class="kw">false</span>;

<span class="kw">void</span> <span class="fn">setup</span>() {
  Serial.<span class="fn">begin</span>(<span class="nm">9600</span>);
  SPI.<span class="fn">begin</span>();
  mfrc522.<span class="fn">PCD_Init</span>();
  schlossServo.<span class="fn">attach</span>(SERVO_PIN);
  schlossServo.<span class="fn">write</span>(<span class="nm">0</span>);            <span class="cm">// locked</span>
  <span class="fn">pinMode</span>(Licht, OUTPUT);
  <span class="fn">pinMode</span>(off, INPUT_PULLUP);
  <span class="fn">digitalWrite</span>(Licht, LOW);
  Serial.<span class="fn">println</span>(<span class="st">"RFID bereit"</span>);
}

<span class="kw">void</span> <span class="fn">loop</span>() {
  <span class="kw">if</span> (<span class="fn">digitalRead</span>(off) == LOW) {
    lichtAktiv = <span class="kw">false</span>;
    <span class="fn">digitalWrite</span>(Licht, LOW);
    Serial.<span class="fn">println</span>(<span class="st">"Licht aus"</span>);
  }
  <span class="kw">if</span> (!lichtAktiv) {
    <span class="kw">if</span> (mfrc522.<span class="fn">PICC_IsNewCardPresent</span>() &amp;&amp; mfrc522.<span class="fn">PICC_ReadCardSerial</span>()) {
      Serial.<span class="fn">println</span>(<span class="st">"Karte erkannt"</span>);
      lichtAktiv = <span class="kw">true</span>;
      <span class="fn">digitalWrite</span>(Licht, HIGH);
      schlossServo.<span class="fn">write</span>(<span class="nm">90</span>);          <span class="cm">// open</span>
      Serial.<span class="fn">println</span>(<span class="st">"Offnen"</span>);
      lockActive = <span class="kw">true</span>;
      unlockStart = <span class="fn">millis</span>();
      mfrc522.<span class="fn">PICC_HaltA</span>();
    }
  }
  <span class="kw">if</span> (lockActive &amp;&amp; <span class="fn">millis</span>() - unlockStart &gt;= <span class="nm">2000</span>) {
    Serial.<span class="fn">println</span>(<span class="st">"Verriegeln"</span>);
    schlossServo.<span class="fn">write</span>(<span class="nm">0</span>);            <span class="cm">// closed</span>
    lockActive = <span class="kw">false</span>;
  }
}`;

export const projects: Project[] = [
  {
    id: "traffic",
    kicker: "Project 01 · Evidence Es 1 Lab",
    title: "Traffic Light System",
    lead:
      "A traffic-light system built on Arduino. Three LEDs (red, yellow, green) act as the traffic light, each driven by a digital output through a current-limiting resistor, cycling automatically in a timed sequence.",
    photos: [
      { src: "/assets/p1-leds.png", cap: "the LEDs on the breadboard" },
      { src: "/assets/p1-code.jpeg", cap: "the code in the Arduino IDE" },
    ],
    components: [
      { name: "Arduino Uno", desc: "", icon: "arduino" },
      { name: "Red LED", desc: "", icon: "led" },
      { name: "Yellow LED", desc: "", icon: "led" },
      { name: "Green LED", desc: "", icon: "led" },
      { name: "Resistors", desc: "", icon: "resistor" },
    ],
    solveIntro:
      "This project recreates a <strong>traffic light for a road crossing</strong>. When a pedestrian presses the button, the lights run through a full safe sequence so cars and pedestrians never get a green light at the same time.",
    solveBullets: [
      "<strong>Safety</strong> — cars and pedestrians take turns, avoiding accidents.",
      "<strong>Automation</strong> — the whole light cycle runs by itself after one button press.",
      "<strong>Real-world model</strong> — shows how a real pedestrian crossing works.",
    ],
    steps: [
      "At start, the car light is green and the pedestrian light is red.",
      "A pedestrian presses the button (Schalter).",
      "Car light goes yellow, then red.",
      "Pedestrian light turns green so people can cross.",
      "After a few seconds it switches back and cars get green again.",
    ],
    codeFile: "traffic_light.ino",
    codeHtml: trafficCode,
    video: "/assets/video-trafficlight.mp4",
    poster: "/assets/p1-leds.png",
  },
  {
    id: "counter",
    kicker: "Project 02 · Lab 2 Evidence",
    title: "Car Parking Sensor",
    lead:
      "A car parking sensor built with an ultrasonic distance sensor (HC-SR04) and a buzzer. The Arduino measures the distance between the car and any object behind it — when the gap gets too small, the buzzer sounds to warn the driver.",
    photos: [
      { src: "/assets/p2-setup.jpeg", cap: "the Arduino + ultrasonic sensor" },
      { src: "/assets/p2-serial.png", cap: "distance readings on the Serial Monitor" },
    ],
    components: [
      { name: "Arduino Uno", desc: "", icon: "arduino" },
      { name: "HC-SR04 ultrasonic sensor", desc: "", icon: "wave" },
      { name: "Buzzer", desc: "", icon: "buzzer" },
      { name: "Breadboard + jumper wires", desc: "", icon: "board" },
    ],
    solveIntro:
      "This project works as a <strong>car parking assistant</strong>. The ultrasonic sensor constantly measures the distance to the nearest object behind the car, and the buzzer alerts the driver before a collision happens.",
    solveBullets: [
      "<strong>Safety</strong> — warns the driver before the car hits an object.",
      "<strong>Real-time</strong> — the buzzer reacts the moment the gap gets too small.",
      "<strong>Simple parking aid</strong> — exactly like the parking sensors in modern cars.",
    ],
    steps: [
      "The ultrasonic sensor sends out a sound pulse and measures how long it takes to bounce back.",
      "The Arduino turns that time into a distance in centimeters.",
      "While the object is far away, the buzzer stays silent.",
      "As the car gets closer, the buzzer beeps faster and faster.",
      "When the gap is very small (under 10 cm), the buzzer becomes a continuous tone.",
    ],
    codeFile: "parking_sensor.ino",
    codeHtml: parkingCode,
    video: "/assets/video-counter.mp4",
    poster: "/assets/p2-setup.jpeg",
  },
  {
    id: "temperature",
    kicker: "Project 03 · Lab Evidence",
    title: "Temperature Sensor",
    lead:
      "A temperature sensor read by the Arduino. It reads the sensor value and shows the temperature live on the Serial Monitor as \u201cTemperatura: XX.00 C\u201d.",
    photos: [
      { src: "/assets/p3-setup.jpeg", cap: "the Arduino + temperature sensor" },
      { src: "/assets/p3-serial.png", cap: "the readings on the Serial Monitor" },
    ],
    components: [
      { name: "Arduino Uno", desc: "", icon: "arduino" },
      { name: "Temperature sensor", desc: "", icon: "temp" },
      { name: "Breadboard + jumper wires", desc: "", icon: "board" },
    ],
    solveIntro:
      "This project <strong>measures the temperature</strong> and shows it live on the Serial Monitor.",
    solveBullets: [
      "<strong>Monitoring</strong> — shows the current temperature in real time.",
      "<strong>Simple</strong> — one sensor is enough.",
      "<strong>Smart-home ready</strong> — could trigger a fan or heater later.",
    ],
    steps: [],
    codeFile: "",
    codeHtml: "",
    hideCode: true,
    video: "/assets/video-temperature.mp4",
    poster: "/assets/p3-setup.jpeg",
  },
  {
    id: "rfid",
    kicker: "Project 04 · Evidence Lab",
    title: "RFID Smart Door Lock",
    lead:
      "An embedded system based on an Arduino with an RFID sensor and a micro servo motor. The RFID reader detects authorized cards or tags; when the card is recognized, the servo moves automatically to simulate opening a smart door lock.",
    photos: [
      { src: "/assets/photo-rfid-servo.png", cap: "full setup — RFID reader + servo lock" },
      { src: "/assets/photo-board-hand.jpeg", cap: "the wired Arduino + breadboard" },
      { src: "/assets/photo-board-laptop.jpeg", cap: "connected to the laptop" },
    ],
    components: [
      { name: "Arduino Uno", desc: "Controls the whole system", icon: "arduino" },
      { name: "RFID RC522 sensor", desc: "Detects RFID cards / tags", icon: "rfid" },
      { name: "SG90 Micro Servo", desc: "Works like the smart door lock", icon: "servo" },
      { name: "LED indicator", desc: "Turns ON when access is granted", icon: "led" },
      { name: "Push button", desc: "Turns the light OFF", icon: "button" },
      { name: "Breadboard + jumper wires", desc: "Connect everything", icon: "board" },
    ],
    solveIntro:
      "This system could be used in a <strong>smart house for secure access control</strong>, allowing only authorized people to enter. It works as a smart RFID door lock for home security and automated access.",
    solveBullets: [
      "<strong>Security</strong> — only recognized cards or tags can unlock the door.",
      "<strong>Automation</strong> — the door locks and unlocks by itself, no key needed.",
      "<strong>Convenience</strong> — fast access with a simple tap of a card or tag.",
    ],
    steps: [
      "The RFID card is scanned.",
      "The Arduino checks the card.",
      "The LED turns ON (access granted).",
      "The servo rotates to 90° and unlocks the door.",
      "After 2 seconds the servo returns to 0° and locks again.",
    ],
    codeFile: "rfid_smart_lock.ino",
    codeHtml: rfidCode,
    video: "/assets/video-rfid.mp4",
    poster: "/assets/photo-rfid-servo.png",
  },
];

export function getProject(id: string): Project | undefined {
  return projects.find((p) => p.id === id);
}
