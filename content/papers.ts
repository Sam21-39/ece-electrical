import type { Paper } from './types';

// Final written exams (MAKAUT end-semester pattern; subject name comes from content/site.ts). Questions only: the answer key is kept outside this repo.
const A = { title: 'Group A (Very Short Answer Type Questions)', instructions: String.raw`Answer all questions. Each question carries 1 mark. For multiple-choice questions, write the correct option. $1 \times 10 = 10$` };
const B = { title: 'Group B (Short Answer Type Questions)', instructions: String.raw`Answer any three of the following. Each question carries 5 marks. $5 \times 3 = 15$` };
const C = { title: 'Group C (Long Answer Type Questions)', instructions: String.raw`Answer any three of the following. Each question carries 15 marks; marks for each part are shown in brackets. $15 \times 3 = 45$` };
const q = (marks: number) => (text: string) => ({ text, marks });
const a = q(1), b = q(5), c = q(15);

const papers: Paper[] = [
  {
    id: 'paper-1',
    title: 'Final exam 1',
    minutes: 180,
    fullMarks: 70,
    sections: [
      { ...A, questions: [
        a(String.raw`The earth pin of a standard 3-pin plug is (a) thicker and longer than the other two pins (b) thinner and shorter than the other two pins (c) the same size as the other two pins (d) thinner but longer than the other two pins`),
        a(String.raw`In a miniature circuit breaker (MCB), tripping on a short circuit is produced by (a) the bimetallic strip (b) the electromagnetic (solenoid) trip (c) a fuse wire inside it (d) an earth-leakage coil`),
        a(String.raw`Three resistors of $2\,\Omega$, $3\,\Omega$ and $6\,\Omega$ are connected in parallel. Find the equivalent resistance.`),
        a(String.raw`A sinusoidal voltage has a peak value of $325\ \text{V}$. Find its RMS value.`),
        a(String.raw`In a purely inductive AC circuit, the current (a) lags the voltage by $90^\circ$ (b) leads the voltage by $90^\circ$ (c) is in phase with the voltage (d) lags the voltage by $45^\circ$`),
        a(String.raw`A transformer has 500 turns on the primary and 100 turns on the secondary. If the primary is connected to $230\ \text{V}$ AC, find the secondary voltage.`),
        a(String.raw`The iron (core) loss of a transformer (a) varies as the square of the load current (b) is practically constant at all loads (c) is zero at no load (d) varies directly with the load current`),
        a(String.raw`The ripple factor of a full-wave rectifier without filter is (a) $0.482$ (b) $1.21$ (c) $0.406$ (d) $0.812$`),
        a(String.raw`An inverting amplifier using an ideal op-amp has $R_f = 50\ \text{k}\Omega$ and $R_1 = 10\ \text{k}\Omega$. Find the output voltage for an input of $0.3\ \text{V}$.`),
        a(String.raw`The input impedance of an ideal op-amp is (a) zero (b) infinite (c) $1\ \text{k}\Omega$ (d) equal to the output impedance`),
      ] },
      { ...B, questions: [
        b(String.raw`What is earthing? Why is it necessary in a domestic installation? State three differences between an MCB and a rewirable fuse.`),
        b(String.raw`A $12\ \text{V}$ battery has its positive terminal at node A and its negative terminal at the ground node G. $R_1 = 2\,\Omega$ joins A to B, $R_2 = 4\,\Omega$ joins B to G and $R_3 = 3\,\Omega$ joins B to C. A $6\ \text{V}$ battery is connected between C and G with its positive terminal at C. Using mesh analysis, find the current in $R_2$ and state its direction.`),
        b(String.raw`An alternating current is given by $i = 14.14\sin(100\pi t)\ \text{A}$. Find (i) its RMS value, (ii) its average value over a half cycle, (iii) its frequency and time period, (iv) its form factor and (v) the value of $i$ at $t = 2.5\ \text{ms}$.`),
        b(String.raw`Write the EMF equation of a transformer. A $230/115\ \text{V}$, $50\ \text{Hz}$ single-phase transformer has 400 turns on its primary. Find (i) the maximum flux in the core and (ii) the number of secondary turns.`),
        b(String.raw`A full-wave bridge rectifier with ideal diodes is fed from a transformer secondary of $12\ \text{V}$ (RMS) and supplies a load of $1\ \text{k}\Omega$. Find (i) the peak secondary voltage, (ii) the DC load voltage, (iii) the DC load current and (iv) the peak inverse voltage of each diode.`),
      ] },
      { ...C, questions: [
        c(String.raw`(a) State Thevenin's theorem. A $24\ \text{V}$ battery has its positive terminal at node P and its negative terminal at ground G. $R_1 = 4\,\Omega$ joins P to X, $R_2 = 12\,\Omega$ joins X to G and $R_3 = 3\,\Omega$ joins X to terminal A; terminal B is the ground G. Find the Thevenin equivalent across A–B and the current in a load $R_L = 6\,\Omega$ connected across A–B. [8] (b) A $10\ \text{V}$ battery has its positive terminal at node A and negative at ground G. $R_1 = 2\,\Omega$ joins A to B, $R_2 = 5\,\Omega$ joins B to G and $R_3 = 3\,\Omega$ joins B to C. A $5\ \text{V}$ battery is connected between C and G with its positive terminal at G. Taking clockwise mesh currents $I_1$ (loop A–B–G) and $I_2$ (loop B–C–G), write the mesh equations and find $I_1$, $I_2$ and the current in $R_2$. [7]`),
        c(String.raw`(a) A series circuit has $R = 10\,\Omega$, $L = 0.1\ \text{H}$ and $C = 150\ \mu\text{F}$ and is connected to a $230\ \text{V}$, $50\ \text{Hz}$ supply. Find (i) $X_L$ and $X_C$, (ii) the impedance, (iii) the current, (iv) the power factor, stating whether it is leading or lagging, and (v) the active power consumed. [9] (b) Define power factor. Explain, with the power triangle, why a low power factor is undesirable for the supply system, and name two methods of improving it. [6]`),
        c(String.raw`(a) A $20\ \text{kVA}$, $2200/220\ \text{V}$ single-phase transformer has an iron loss of $200\ \text{W}$ and a full-load copper loss of $300\ \text{W}$. Find the efficiency (i) at full load, $0.8$ power factor lagging, and (ii) at half load, unity power factor. (iii) Find the kVA load at which the efficiency is maximum and the maximum efficiency at unity power factor. [9] (b) Name the losses that occur in a transformer. Explain how each depends on the load and how each is kept small in practice. [6]`),
        c(String.raw`(a) With a circuit description and waveforms, explain the working of a centre-tapped full-wave rectifier with a capacitor filter. Why does the filter reduce the ripple? [6] (b) A full-wave rectifier delivers a peak voltage $V_m = 20\ \text{V}$ from a $50\ \text{Hz}$ supply to a load $R_L = 500\,\Omega$ shunted by a capacitor $C = 1000\ \mu\text{F}$. Using $r = \dfrac{1}{4\sqrt{3}\,f C R_L}$ and $V_{dc} = \dfrac{V_m}{1 + \frac{1}{4 f C R_L}}$, find (i) the ripple factor, (ii) the DC output voltage and (iii) the DC load current. (iv) What would the DC output voltage be without the capacitor? [9]`),
        c(String.raw`(a) Using the virtual-ground concept, derive the voltage gain of an inverting amplifier. For $R_1 = 4.7\ \text{k}\Omega$ and $R_f = 47\ \text{k}\Omega$, find the gain and the output for an input of $0.25\ \text{V}$. [7] (b) Draw an inverting summing amplifier with three inputs and derive its output. Using $R_f = 30\ \text{k}\Omega$, choose $R_1$, $R_2$, $R_3$ so that $V_o = -(2V_1 + 3V_2 + 5V_3)$, and find $V_o$ for $V_1 = 0.1\ \text{V}$, $V_2 = 0.2\ \text{V}$, $V_3 = -0.1\ \text{V}$. [8]`),
      ] },
    ],
  },
  {
    id: 'paper-2',
    title: 'Final exam 2',
    minutes: 180,
    fullMarks: 70,
    sections: [
      { ...A, questions: [
        a(String.raw`An RCCB (ELCB) trips when (a) the currents in the phase and neutral wires differ by more than its rated residual current (b) the supply voltage exceeds its rating (c) the load current exceeds its rating (d) the supply frequency changes`),
        a(String.raw`The rated residual operating current of an RCCB used for the protection of people in homes is typically (a) $30\ \text{mA}$ (b) $300\ \text{mA}$ (c) $3\ \text{A}$ (d) $30\ \text{A}$`),
        a(String.raw`Three equal resistors of $9\,\Omega$ are connected in delta. Find the resistance of each arm of the equivalent star.`),
        a(String.raw`Find the resonant frequency of a series RLC circuit with $L = 10\ \text{mH}$ and $C = 10\ \mu\text{F}$.`),
        a(String.raw`At series resonance, the impedance of an RLC circuit is (a) minimum and equal to $R$ (b) maximum (c) zero (d) equal to $X_L + X_C$`),
        a(String.raw`A load draws $10\ \text{kW}$ at a power factor of $0.8$ lagging. Find its apparent power in kVA.`),
        a(String.raw`A 4-pole, lap-wound DC generator has 500 armature conductors and a flux of $0.02\ \text{Wb}$ per pole. Find the generated EMF at $1200\ \text{rpm}$.`),
        a(String.raw`The barrier potential of a silicon PN junction at room temperature is about (a) $0.3\ \text{V}$ (b) $0.7\ \text{V}$ (c) $1.1\ \text{V}$ (d) $0.1\ \text{V}$`),
        a(String.raw`A transistor has $\alpha = 0.98$. Find $\beta$.`),
        a(String.raw`In an n-channel enhancement MOSFET, a conducting channel forms when $V_{GS}$ (a) exceeds the positive threshold voltage $V_T$ (b) is zero (c) is negative (d) equals the pinch-off voltage`),
      ] },
      { ...B, questions: [
        b(String.raw`What is an electric shock? State the factors on which its severity depends and the first-aid steps for a person who has received a shock. Explain how an RCCB (ELCB) protects a person.`),
        b(String.raw`A $10\ \text{V}$ battery has its positive terminal at node A and its negative terminal at ground G. $R_1 = 5\,\Omega$ joins A to B and $R_2 = 10\,\Omega$ joins B to G. A $2\ \text{A}$ current source drives current from G into node B. Using the superposition theorem, find the current in $R_2$.`),
        b(String.raw`Two branches are connected in parallel across a $230\ \text{V}$, $50\ \text{Hz}$ supply. Branch 1 has $R = 20\,\Omega$ in series with $X_L = 15\,\Omega$; branch 2 is a capacitor with $X_C = 50\,\Omega$. Find (i) each branch current, (ii) the total current, (iii) the overall power factor and (iv) the total active power.`),
        b(String.raw`A $220\ \text{V}$ DC shunt motor takes an armature current of $40\ \text{A}$ and runs at $1000\ \text{rpm}$. Its armature resistance is $0.25\,\Omega$. Find (i) the back EMF and (ii) the torque developed in the armature.`),
        b(String.raw`A Zener regulator is supplied from $20\ \text{V}$ through a series resistor of $200\,\Omega$. The Zener voltage is $10\ \text{V}$ and the load is $1\ \text{k}\Omega$. Find (i) the load current, (ii) the current in the series resistor, (iii) the Zener current and (iv) the power dissipated in the Zener diode.`),
      ] },
      { ...C, questions: [
        c(String.raw`(a) Two nodes 1 and 2 are measured from the reference node G. A $10\ \text{A}$ current source drives current from G into node 1. $2\,\Omega$ joins node 1 to G, $4\,\Omega$ joins node 1 to node 2 and $8\,\Omega$ joins node 2 to G. A $5\ \text{A}$ current source draws current out of node 2 into G. Using nodal analysis, find $V_1$, $V_2$ and the current in the $4\,\Omega$ resistor. [8] (b) Derive the formulae for converting a delta network into an equivalent star. Convert a delta with $R_{AB} = 6\,\Omega$, $R_{BC} = 3\,\Omega$ and $R_{CA} = 9\,\Omega$ into its equivalent star. [7]`),
        c(String.raw`(a) A series circuit with $R = 10\,\Omega$, $L = 0.2\ \text{H}$ and $C = 50\ \mu\text{F}$ is connected to a $100\ \text{V}$ variable-frequency supply. Find (i) the resonant frequency, (ii) the current at resonance, (iii) the voltage across the inductor at resonance, (iv) the quality factor $Q$ and (v) the bandwidth. [9] (b) Define active, reactive and apparent power and draw the power triangle. A motor takes $5\ \text{kW}$ at $0.75$ power factor lagging from a $230\ \text{V}$ supply. Find the kVA, the kVAR and the current. [6]`),
        c(String.raw`(a) Derive the EMF equation of a DC generator. A 6-pole DC generator has 300 armature conductors and a flux of $0.04\ \text{Wb}$ per pole and runs at $800\ \text{rpm}$. Find the generated EMF if the armature is (i) wave-wound and (ii) lap-wound. [8] (b) Define the voltage regulation of a transformer. A $10\ \text{kVA}$, $2000/200\ \text{V}$ transformer has equivalent resistance $0.04\,\Omega$ and equivalent reactance $0.12\,\Omega$ referred to the secondary. Using the approximate formula, find the full-load regulation at (i) $0.8$ power factor lagging and (ii) unity power factor. [7]`),
        c(String.raw`(a) Explain the behaviour of a PN junction under forward and reverse bias and sketch its I–V characteristic. Using $I = I_s\left(e^{V/\eta V_T} - 1\right)$ with $I_s = 10\ \text{nA}$, $\eta = 2$ and $V_T = 26\ \text{mV}$, find the diode current at $V = 0.6\ \text{V}$. [8] (b) Distinguish Zener and avalanche breakdown. A Zener regulator with $V_Z = 9\ \text{V}$ feeds a constant load current of $20\ \text{mA}$; the input varies from $15\ \text{V}$ to $20\ \text{V}$. Find the series resistance that keeps the Zener current at least $5\ \text{mA}$, and the maximum Zener current and power dissipation. [7]`),
        c(String.raw`(a) Describe the input and output characteristics of a BJT in common-emitter configuration and mark the active, saturation and cut-off regions. Derive the relation $\beta = \dfrac{\alpha}{1 - \alpha}$. [7] (b) In a fixed-bias CE circuit, $V_{CC} = 12\ \text{V}$, $R_B = 470\ \text{k}\Omega$ (from $V_{CC}$ to the base), $R_C = 2\ \text{k}\Omega$ (from $V_{CC}$ to the collector), the emitter is grounded, $V_{BE} = 0.7\ \text{V}$ and $\beta = 100$. Find $I_B$, $I_C$, $I_E$, $V_{CE}$ and $\alpha$, and state the region of operation. [8]`),
      ] },
    ],
  },
  {
    id: 'paper-3',
    title: 'Final exam 3',
    minutes: 180,
    fullMarks: 70,
    sections: [
      { ...A, questions: [
        a(String.raw`In house wiring, switches are always connected in (a) the phase (live) wire (b) the neutral wire (c) the earth wire (d) either the phase or the neutral wire`),
        a(String.raw`A $12\ \text{V}$, $100\ \text{Ah}$ battery supplies a steady current of $5\ \text{A}$. For how many hours can it do so (ideally)?`),
        a(String.raw`Find the time constant of a series RC circuit with $R = 5\ \text{k}\Omega$ and $C = 20\ \mu\text{F}$.`),
        a(String.raw`Maximum power is transferred from a DC source to a load when (a) $R_L = R_{th}$ (b) $R_L = 2R_{th}$ (c) $R_L = 0$ (d) $R_L$ is infinite`),
        a(String.raw`A balanced star-connected load is fed from a $400\ \text{V}$ (line) three-phase supply. Find the phase voltage.`),
        a(String.raw`Find the synchronous speed of a 4-pole, $50\ \text{Hz}$ induction motor in rpm.`),
        a(String.raw`A stepper motor has a step angle of $1.8^\circ$. How many steps does it take to complete one revolution?`),
        a(String.raw`An LED emits light when it is (a) forward biased (b) reverse biased (c) unbiased (d) in Zener breakdown`),
        a(String.raw`A photodiode is normally operated in (a) reverse bias (b) forward bias (c) zero bias only (d) breakdown`),
        a(String.raw`A JFET is a (a) voltage-controlled device (b) current-controlled device (c) bipolar device (d) power-controlled device`),
      ] },
      { ...B, questions: [
        b(String.raw`Describe briefly any three types of domestic wiring (for example cleat, casing-capping, batten and conduit) with one advantage of each. Name the main layers of an underground power cable from the inside out.`),
        b(String.raw`A $24\ \text{V}$ battery has its positive terminal at node P and its negative terminal at terminal B (ground). $R_1 = 6\,\Omega$ joins P to terminal A and $R_2 = 3\,\Omega$ joins A to B. Find the Norton equivalent across A–B and the current in a load $R_L = 2\,\Omega$ connected across A–B.`),
        b(String.raw`An uncharged $100\ \mu\text{F}$ capacitor is charged through a $10\ \text{k}\Omega$ resistor from a $100\ \text{V}$ DC supply, switched on at $t = 0$. Find (i) the time constant, (ii) the initial current, (iii) the capacitor voltage at $t = 0.5\ \text{s}$ and (iv) the time taken for the capacitor voltage to reach $50\ \text{V}$.`),
        b(String.raw`A 6-pole, $50\ \text{Hz}$ three-phase induction motor runs at $960\ \text{rpm}$. Find (i) the synchronous speed, (ii) the slip and (iii) the frequency of the rotor current. Why can an induction motor never run at synchronous speed?`),
        b(String.raw`Explain why an LED emits light when forward biased. An LED with a forward voltage of $2\ \text{V}$ is to carry $20\ \text{mA}$ from a $5\ \text{V}$ supply. Find the series resistance needed and the power dissipated in it.`),
      ] },
      { ...C, questions: [
        c(String.raw`(a) State and prove the maximum power transfer theorem. A $30\ \text{V}$ battery has its positive terminal at node P and its negative terminal at ground G. $R_1 = 10\,\Omega$ joins P to A, $R_2 = 15\,\Omega$ joins A to G and $R_3 = 4\,\Omega$ joins A to terminal X; terminal Y is the ground G. Find the load resistance across X–Y that receives maximum power, the maximum power and the load current. [8] (b) A coil of resistance $20\,\Omega$ and inductance $2\ \text{H}$ is switched onto a $100\ \text{V}$ DC supply at $t = 0$. Find (i) the time constant, (ii) the final current, (iii) the current at $t = 0.1\ \text{s}$, (iv) the time for the current to reach $4\ \text{A}$ and (v) the energy stored in the coil at steady state. [7]`),
        c(String.raw`(a) For a balanced three-phase load, state the relations between line and phase values of voltage and current in star and in delta, and show that the total power is $P = \sqrt{3}\,V_L I_L \cos\phi$. [6] (b) Three identical coils, each of resistance $8\,\Omega$ and inductive reactance $6\,\Omega$, are connected to a $400\ \text{V}$, $50\ \text{Hz}$ three-phase supply. Find the line current and the total power when the coils are connected (i) in star and (ii) in delta. [9]`),
        c(String.raw`(a) Explain how a rotating magnetic field makes a three-phase induction motor run and why slip is necessary. A 4-pole, $50\ \text{Hz}$ induction motor has a full-load slip of $4\%$. Find the full-load speed and the rotor frequency. If the power input to the rotor is $10\ \text{kW}$, find the rotor copper loss and the mechanical power developed. [8] (b) Explain why a single-phase induction motor is not self-starting and how a capacitor-start motor overcomes this. Write short notes on the stepper motor and the BLDC motor. [7]`),
        c(String.raw`(a) Distinguish between drift current and diffusion current in a semiconductor. Explain how the depletion region and barrier potential of a PN junction are formed. [6] (b) A bridge rectifier with ideal diodes is fed from $230\ \text{V}$, $50\ \text{Hz}$ mains through a $10:1$ step-down transformer and supplies a load of $100\,\Omega$. Find (i) the peak secondary voltage, (ii) the DC load voltage, (iii) the DC load current, (iv) the RMS load current, (v) the PIV of each diode, (vi) the ripple frequency and (vii) the DC power delivered to the load. [9]`),
        c(String.raw`(a) Describe the construction and working of an n-channel JFET and sketch its transfer characteristic. Using $I_D = I_{DSS}\left(1 - \dfrac{V_{GS}}{V_P}\right)^2$ with $I_{DSS} = 10\ \text{mA}$ and $V_P = -4\ \text{V}$, find $I_D$ and the transconductance $g_m$ at $V_{GS} = -2\ \text{V}$. [8] (b) Derive the output of a difference amplifier with $R_1 = 10\ \text{k}\Omega$ at each input and $R_f = 50\ \text{k}\Omega$ (feedback and ground resistors equal). Find $V_o$ when $1.0\ \text{V}$ is applied to the inverting input and $1.2\ \text{V}$ to the non-inverting input. Name the four h-parameters of a transistor in CE configuration and state their units. [7]`),
      ] },
    ],
  },
];

export default papers;
