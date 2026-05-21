"use client";

import Particles from "react-tsparticles";
import { loadSlim } from "tsparticles-slim";

export default function ParticlesBackground() {

    const particlesInit = async (engine: any) => {
        await loadSlim(engine);
    };

    return (
        <Particles
            id="tsparticles"
            init={particlesInit}
            options={{
                fullScreen: {
                    enable: true,
                    zIndex: -1,
                },
                particles: {
                    number: {
                        value: 60,
                    },
                    move: {
                        enable: true,
                        speed: 1,
                    },
                    links: {
                        enable: true,
                    },
                },
            }}
        />
    );
}