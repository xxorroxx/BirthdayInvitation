"""Generate the absurd birthday invitation audio with edge-tts."""
import asyncio
import edge_tts

TEXT = (
    "ATENCION HIJOS DE UNA GRAN PUTA. "
    "SABADO 27 DE JUNIO OCHO DE LA NOCHE. "
    "HAGAMOS UN ASADO. "
    "EL QUE NO VIENE ES PROGRAMADOR COBOL Y COLECCIONA CARTAS POKEMON."
)

VOICE = "es-AR-TomasNeural"
OUTPUT = "assets/audio.mp3"


async def main():
    communicate = edge_tts.Communicate(TEXT, VOICE, rate="+35%", pitch="-3Hz")
    await communicate.save(OUTPUT)
    print(f"Audio guardado en {OUTPUT}")


if __name__ == "__main__":
    asyncio.run(main())
