// Datos de los planetas (TODOS los temas solicitados)
const planetsData = [
  {
    id: "os-intro",
    name: "¿Qué es un SO?",
    color: "cyan",
    position: { x: 15, y: 20 },
    size: 100,
    description: "El corazón digital que da vida a tu computadora",
    character: "🤖",
    content: [
      "Un Sistema Operativo (SO) es el software fundamental que gestiona todos los recursos de hardware y software de una computadora. Es como el director de una orquesta digital que coordina a todos los músicos (componentes) para crear una sinfonía perfecta.",
      "Sin un SO, tu computadora sería solo un conjunto de piezas electrónicas sin coordinación. El procesador no sabría qué hacer, la memoria estaría desorganizada, y los dispositivos periféricos no podrían comunicarse. El SO proporciona la inteligencia necesaria para que todo funcione.",
      "Historia: Los primeros SO aparecieron en los años 50 como simples programas de control. Evolucionaron desde sistemas batch (procesamiento por lotes) hasta los modernos sistemas multiproceso y multitarea que usamos hoy.",
      "Funciones principales del SO: Gestión de procesos (ejecutar programas), gestión de memoria (asignar RAM), gestión de archivos (organizar datos), control de dispositivos de E/S (teclado, ratón, impresoras), y proporcionar seguridad y protección.",
      "El SO actúa como intermediario entre el usuario y el hardware. Cuando abres una aplicación, el SO carga el programa en memoria, le asigna recursos de CPU, gestiona sus archivos y controla su acceso a dispositivos.",
      "Componentes clave: Kernel (núcleo del sistema), Shell (interfaz de usuario), Sistema de archivos, Drivers de dispositivos, Utilidades del sistema. Cada componente tiene un rol específico en el funcionamiento general.",
      "Ejemplos populares: Windows (77% del mercado de escritorio), macOS (15% del mercado), Linux (2% escritorio pero dominante en servidores), Android (71% móviles), iOS (28% móviles). Cada uno diseñado para diferentes necesidades y dispositivos.",
      "Importancia actual: En la era digital, los SO son omnipresentes. Están en computadoras, smartphones, tablets, smart TVs, relojes inteligentes, automóviles, electrodomésticos conectados y hasta en sistemas industriales y médicos.",
    ],
  },
  {
    id: "os-types",
    name: "Tipos de SO",
    color: "magenta",
    position: { x: 35, y: 15 },
    size: 90,
    description: "Un multiverso de sistemas para cada necesidad",
    character: "🌐",
    content: [
      "SO de Escritorio: Windows (interfaz gráfica intuitiva, compatible con la mayoría del software comercial), macOS (diseño elegante, optimizado para hardware Apple), Linux (código abierto, altamente personalizable, múltiples distribuciones como Ubuntu, Fedora, Debian). Diseñados para productividad personal, creatividad y entretenimiento.",
      "SO Móviles: Android (basado en Linux, código abierto, utilizado por Samsung, Xiaomi, Huawei) e iOS (exclusivo de Apple, ecosistema cerrado y controlado). Optimizados para pantallas táctiles, sensores (GPS, acelerómetro, giroscopio), gestión eficiente de batería, conectividad 4G/5G/WiFi constante y tiendas de aplicaciones.",
      "SO de Tiempo Real (RTOS): FreeRTOS, VxWorks, QNX. Utilizados en sistemas críticos donde el tiempo de respuesta es vital: aviónica (sistemas de vuelo), control industrial (robots de manufactura), dispositivos médicos (marcapasos, ventiladores), automotriz (sistemas de frenado ABS, airbags). Garantizan que las tareas se ejecuten en tiempos predecibles y deterministas.",
      "SO de Servidor: Windows Server (Active Directory, fácil integración con ecosistema Microsoft), Linux Server (RHEL, CentOS, Ubuntu Server - dominan el mercado con 70% de servidores web). Diseñados para: gestionar miles de usuarios simultáneos, alta disponibilidad (99.99% uptime), balanceo de carga, virtualización, servicios de red (DNS, DHCP, web hosting).",
      "SO Embebidos: Sistemas operativos integrados en dispositivos específicos. Ejemplos: sistemas de control de electrodomésticos inteligentes, routers y switches de red, sistemas de navegación GPS, consolas de videojuegos (PlayStation OS, Xbox OS), cajeros automáticos.",
      "SO Distribuidos: Diseñados para gestionar un conjunto de computadoras independientes que funcionan como un sistema único. Ejemplos: Google File System, Hadoop. Usados en big data, computación en la nube, procesamiento paralelo masivo.",
      "SO en la Nube: Chrome OS (diseñado por Google, casi todo funciona en el navegador), sistemas operativos containerizados. Dependen de conexión a Internet, almacenamiento en la nube, aplicaciones web.",
      "Tendencias futuras: SO para IoT (Internet of Things), sistemas operativos cuánticos (para computadoras cuánticas), SO con IA integrada, sistemas operativos descentralizados basados en blockchain.",
    ],
  },
  {
    id: "firmware",
    name: "Firmware",
    color: "purple",
    position: { x: 55, y: 10 },
    size: 85,
    description: "El software grabado en el hardware",
    character: "💾",
    content: [
      "El firmware es software de bajo nivel que está permanentemente grabado en un chip de memoria dentro de un dispositivo de hardware. Es el puente crítico entre el hardware físico (circuitos, chips) y el software de alto nivel (sistema operativo, aplicaciones).",
      "Características principales: Persiste sin energía (no se borra al apagar), almacenado en memoria ROM (Read-Only Memory), EEPROM (Electrically Erasable ROM) o memoria flash. Controla funciones fundamentales del hardware a nivel muy básico, ejecutándose antes que cualquier sistema operativo.",
      "Ubicación física: El firmware reside en chips de memoria soldados directamente en las placas de circuito del dispositivo. Por ejemplo, en la placa base de tu computadora hay un chip que contiene el BIOS/UEFI.",
      "Ejemplos cotidianos: BIOS/UEFI (inicializa la computadora al encender), firmware de routers WiFi (gestiona conexiones de red), firmware de impresoras (controla motores y cabezales de impresión), SSD/HDD firmware (optimiza lectura/escritura de datos), firmware de cámaras digitales (procesamiento de imágenes, autofoco), firmware de smartphones (gestión de radio, batería, sensores).",
      "Tipos de firmware: Firmware de bajo nivel (controla hardware específico directamente), firmware de alto nivel (más complejo, puede incluir mini-SO), firmware de dispositivos (dispositivos periféricos como teclados, ratones), firmware de red (switches, routers, módems).",
      "Actualización de firmware (Flashing): Aunque está 'grabado', puede actualizarse mediante un proceso llamado 'flasheo'. Razones para actualizar: corregir bugs críticos, añadir nuevas funciones, mejorar rendimiento, parches de seguridad. ADVERTENCIA: Una actualización de firmware fallida puede dejar el dispositivo inutilizable ('bricked').",
      "Proceso de flasheo: Descargar firmware oficial del fabricante → Usar herramienta específica de actualización → Nunca interrumpir el proceso (no apagar dispositivo) → Verificar que la actualización fue exitosa. Muchos dispositivos modernos tienen actualizaciones automáticas de firmware.",
      "Importancia en seguridad: El firmware puede contener vulnerabilidades críticas. Ataques a firmware (como rootkits de firmware) son extremadamente peligrosos porque operan por debajo del sistema operativo, siendo casi indetectables. Por eso las actualizaciones de seguridad de firmware son cruciales.",
    ],
  },
  {
    id: "bios-uefi",
    name: "BIOS y UEFI",
    color: "green",
    position: { x: 75, y: 20 },
    size: 95,
    description: "Los primeros en despertar al encender",
    character: "🔌",
    content: [
      "BIOS (Basic Input/Output System): Firmware desarrollado en los años 70 que inicializa y prueba el hardware de la computadora al encender. Es el primer software que se ejecuta, incluso antes del sistema operativo. Reside en un chip ROM en la placa base.",
      "Funciones del BIOS: POST (Power-On Self Test - prueba que todo el hardware funcione correctamente), inicializar y configurar dispositivos de hardware (CPU, RAM, tarjetas de video), cargar y ejecutar el bootloader desde el dispositivo de arranque, proporcionar interfaz para configuración básica del sistema (orden de arranque, fecha/hora, configuración de RAM).",
      "UEFI (Unified Extensible Firmware Interface): Sucesor moderno del BIOS desarrollado en los 2000s por Intel. Supera las limitaciones del BIOS legacy: soporta discos mayores a 2TB (GPT vs MBR), arranque más rápido (5-10 segundos vs 15-30 del BIOS), interfaz gráfica con soporte de ratón, capacidad de red integrada, mejor seguridad con Secure Boot.",
      "Proceso completo de arranque: 1) Presionas el botón de encendido → 2) PSU (fuente de poder) envía señal a placa base → 3) BIOS/UEFI se carga desde chip ROM → 4) POST verifica CPU, RAM, GPU, teclado → 5) Si todo OK, busca bootloader en orden configurado (USB, HDD, SSD, DVD) → 6) Carga bootloader (GRUB en Linux, Windows Boot Manager) → 7) Bootloader carga kernel del SO → 8) Kernel inicia servicios del sistema → 9) Pantalla de login aparece.",
      "Secure Boot (exclusivo UEFI): Característica de seguridad que verifica firmas digitales criptográficas de cada componente del proceso de arranque. Solo permite ejecutar bootloaders y kernels firmados por entidades certificadas. Previene: rootkits de arranque, malware pre-OS, bootkits. Nota: puede causar problemas con distribuciones Linux no certificadas.",
      "Acceso a BIOS/UEFI: Durante el arranque, presiona tecla específica (generalmente F2, F10, F12, DEL o ESC - depende del fabricante). En la interfaz puedes: cambiar orden de arranque, habilitar/deshabilitar dispositivos, ajustar voltaje/velocidad de CPU (overclocking), configurar virtualization support (VT-x, AMD-V), activar/desactivar Secure Boot.",
      "Diferencias clave BIOS vs UEFI: BIOS usa MBR (límite 2TB), UEFI usa GPT (discos hasta 9.4 ZB). BIOS es modo 16-bit, UEFI es 32/64-bit. BIOS tiene interfaz de texto, UEFI tiene GUI. BIOS arranque lento, UEFI arranque rápido. BIOS sin seguridad avanzada, UEFI tiene Secure Boot.",
      "Actualización de BIOS/UEFI: Los fabricantes lanzan actualizaciones para: soportar nuevos CPUs, corregir bugs críticos, mejorar compatibilidad con RAM, parchar vulnerabilidades de seguridad (como Spectre, Meltdown). Proceso riesgoso: una actualización fallida puede 'brickear' la placa base. Siempre usar fuente ininterrumpida (UPS) durante actualización.",
    ],
  },
  {
    id: "partitions",
    name: "Particiones",
    color: "orange",
    position: { x: 85, y: 40 },
    size: 88,
    description: "Dividiendo territorios en el disco",
    character: "🗂️",
    content: [
      "Una partición es una división lógica del espacio de almacenamiento de un disco duro o SSD. Es como dividir un terreno grande en varios lotes independientes. Cada partición funciona como una unidad de almacenamiento separada, con su propio sistema de archivos y letra de unidad (C:, D:, E: en Windows) o punto de montaje (/home, /boot en Linux).",
      "Propósito de las particiones: Separar el sistema operativo de los datos personales (si el SO falla, los datos están a salvo), instalar múltiples sistemas operativos en un mismo disco (dual-boot o multi-boot), crear partición de recuperación del sistema, dividir datos para mejor organización, mejorar rendimiento en algunos casos (particiones más pequeñas = búsqueda más rápida).",
      "Esquemas de particionamiento: MBR (Master Boot Record) - estándar antiguo de 1983, máximo 4 particiones primarias o 3 primarias + 1 extendida, límite de 2TB por disco, soporte para BIOS legacy. GPT (GUID Partition Table) - estándar moderno desde 2000s, prácticamente sin límite de particiones (hasta 128 en Windows), soporta discos mayores a 2TB (hasta 9.4 ZB), requiere UEFI, incluye checksums para detectar corrupción, almacena copias de respaldo de la tabla de particiones.",
      "Tipos de particiones en MBR: Partición Primaria (puede arrancar SO, máximo 4 por disco), Partición Extendida (contenedor que puede tener múltiples particiones lógicas), Particiones Lógicas (dentro de la extendida, no pueden arrancar SO directamente). En GPT todas las particiones son primarias.",
      "Sistemas de archivos comunes: NTFS (New Technology File System - Windows, soporta archivos grandes, permisos avanzados, journaling, cifrado), FAT32 (compatible universalmente, límite de 4GB por archivo, usado en USBs), exFAT (para medios extraíbles grandes, sin límite de 4GB), ext4 (Linux, excelente rendimiento, journaling), APFS (Apple File System - macOS/iOS, optimizado para SSD, cifrado nativo, snapshots), Btrfs (Linux moderno, copy-on-write, snapshots, RAID integrado).",
      "Particionamiento en la práctica: Windows típico: C: (Sistema, 100-250GB), D: (Datos personales, resto), Partición de recuperación (oculta, 500MB-1GB). Linux típico: /boot (arranque, 500MB), / (raíz del sistema, 30-50GB), /home (datos usuarios, resto), swap (memoria virtual, tamaño = RAM). macOS: Partición principal APFS, contenedor de recuperación.",
      "Herramientas de particionamiento: Windows: Disk Management (nativo), DiskPart (línea de comandos), GParted (terceros, GUI avanzado). Linux: fdisk (CLI clásico), parted/gparted (moderno), KDE Partition Manager. macOS: Disk Utility. CUIDADO: Redimensionar o eliminar particiones puede causar pérdida de datos - siempre hacer backup primero.",
      "Ventajas del particionamiento: Organización mejorada (separar trabajo, personal, multimedia), seguridad (aislar datos sensibles), respaldo selectivo (respaldar solo partición de datos), dual/multi-boot (Windows + Linux en mismo disco), optimización (diferentes sistemas de archivos según uso), recuperación más fácil (reinstalar SO sin tocar datos). Desventajas: Espacio desperdiciado si mal calculado, complejidad añadida en gestión.",
    ],
  },
  {
    id: "services",
    name: "Servicios del SO",
    color: "blue",
    position: { x: 80, y: 65 },
    size: 92,
    description: "Los trabajadores incansables del sistema",
    character: "⚙️",
    content: [
      "Los servicios (Services en Windows, Daemons en Linux/Unix) son programas que se ejecutan en segundo plano continuamente, sin interfaz gráfica directa ni intervención del usuario. Son los trabajadores invisibles que mantienen el sistema funcionando. Operan sin que los usuarios sean conscientes de su existencia.",
      "Características de los servicios: Se inician automáticamente al arrancar el sistema (o manualmente según configuración), no tienen interfaz de usuario visible, se ejecutan con privilegios especiales (a menudo como sistema o root), persisten durante toda la sesión del SO, pueden reiniciarse automáticamente si fallan.",
      "Ejemplos esenciales en Windows: Windows Update (descargar e instalar actualizaciones), Windows Defender (protección antivirus en tiempo real), Print Spooler (gestionar cola de impresión), DHCP Client (obtener dirección IP automáticamente), DNS Client (resolver nombres de dominio), Windows Audio (reproducir sonidos), Task Scheduler (ejecutar tareas programadas), Remote Desktop (acceso remoto), Windows Search (indexar archivos para búsqueda rápida).",
      "Ejemplos esenciales en Linux: systemd (gestor de servicios e init system moderno), sshd (servidor SSH para acceso remoto), cron (programar tareas), NetworkManager (gestionar conexiones de red), firewalld/ufw (firewall), apache2/nginx (servidores web), mysql/postgresql (bases de datos), docker (contenedores), cups (servicio de impresión).",
      "Estados de un servicio: Running (ejecutándose activamente), Stopped (detenido, no en memoria), Paused (pausado temporalmente), Starting (iniciando), Stopping (deteniéndose). Configuración de inicio: Automatic (inicia al arrancar sistema), Manual (inicia solo cuando se solicita explícitamente), Disabled (no puede iniciarse).",
      "Gestión de servicios en Windows: services.msc (interfaz gráfica - Win+R → services.msc), permite ver todos los servicios, iniciar/detener/reiniciar, cambiar tipo de inicio, ver dependencias. PowerShell/CMD: Get-Service (listar), Start-Service (iniciar), Stop-Service (detener), Restart-Service (reiniciar), Set-Service (configurar).",
      "Gestión de servicios en Linux (systemd): systemctl status [servicio] (ver estado), systemctl start [servicio] (iniciar), systemctl stop [servicio] (detener), systemctl restart [servicio] (reiniciar), systemctl enable [servicio] (habilitar inicio automático), systemctl disable [servicio] (deshabilitar inicio automático), journalctl -u [servicio] (ver logs del servicio).",
      "Importancia y precauciones: Servicios innecesarios consumen RAM y CPU → deshabilitar servicios no usados mejora rendimiento. Algunos servicios son críticos → nunca deshabilitar servicios del sistema sin investigar primero. Dependencias → algunos servicios dependen de otros, desactivar uno puede romper otro. Seguridad → servicios con vulnerabilidades son puerta de entrada para atacantes, mantener actualizados. Malware → algunos malware se disfrazan como servicios legítimos.",
    ],
  },
  {
    id: "kernel",
    name: "El Kernel",
    color: "cyan",
    position: { x: 60, y: 75 },
    size: 110,
    description: "El núcleo todopoderoso del sistema",
    character: "⚡",
    content: [
      "El kernel (núcleo) es el corazón del sistema operativo. Es la capa de software más profunda, que opera directamente sobre el hardware físico. Todo el resto del sistema operativo se construye sobre el kernel. Es el primer programa que se carga al arrancar (después del bootloader) y permanece en memoria RAM continuamente.",
      "Responsabilidades críticas del kernel: Gestión absoluta de la memoria RAM (asignar, liberar, proteger), planificación de procesos (decidir qué programa usa CPU y cuándo), manejo de interrupciones de hardware (teclado presionado, disco listo), drivers de dispositivos (comunicación con hardware), syscalls (sistema de llamadas - interfaz entre programas y kernel), sistema de archivos (leer/escribir en disco), gestión de red (TCP/IP stack).",
      "Modos de operación del CPU: Kernel mode/Ring 0 (acceso total al hardware, puede ejecutar cualquier instrucción de CPU, acceso directo a memoria física), User mode/Ring 3 (acceso restringido, programas normales ejecutan aquí, deben pedir al kernel para operaciones privilegiadas). Esta separación es crucial para seguridad y estabilidad - un programa de usuario no puede crashear el sistema completo.",
      "Tipos de arquitectura de kernel - Kernel Monolítico: Todo el código del kernel corre en un solo espacio de memoria en modo privilegiado. Drivers, sistema de archivos, red, todo integrado. Ventajas: muy rápido (sin overhead de comunicación), eficiente. Desventajas: un bug en un driver puede crashear todo el sistema. Ejemplos: Linux, Unix tradicional, MS-DOS.",
      "Microkernel: Kernel mínimo que solo maneja funciones críticas (planificación, IPC, memoria básica). Drivers y servicios corren en user space como procesos separados. Ventajas: más estable (driver crashea solo él, no el sistema), modular, fácil mantenimiento. Desventajas: overhead de comunicación entre componentes, potencialmente más lento. Ejemplos: MINIX, QNX, Mach.",
      "Kernel Híbrido: Mezcla de monolítico y microkernel. Núcleo pequeño pero algunos servicios (como drivers críticos) corren en kernel space para rendimiento. Intenta balancear velocidad y modularidad. Ejemplos: Windows NT (XP, 7, 10, 11), macOS/Darwin, ReactOS.",
      "System Calls (llamadas al sistema): Interfaz entre programas de usuario y kernel. Cuando un programa necesita hacer algo privilegiado (abrir archivo, asignar memoria, crear proceso), hace un syscall. Proceso: programa invoca syscall → CPU cambia a kernel mode → kernel ejecuta la operación → retorna resultado → CPU vuelve a user mode. Ejemplos: open(), read(), write(), fork(), exec(), malloc().",
      "Kernel panic y pantalla azul: Cuando el kernel detecta un error fatal irrecuperable (corrupción de memoria crítica, driver defectuoso, hardware fallando), detiene todo el sistema inmediatamente para evitar corrupción de datos. Linux: Kernel Panic (pantalla con error de kernel, sistema totalmente congelado). Windows: BSOD (Blue Screen of Death - pantalla azul con código de error). macOS: Kernel panic (pantalla gris con mensaje multilíngüe). La única solución es reiniciar.",
    ],
  },
  {
    id: "process-management",
    name: "Gestión de Procesos",
    color: "magenta",
    position: { x: 35, y: 70 },
    size: 95,
    description: "El arte de hacer malabares con miles de tareas",
    character: "🎭",
    content: [
      "Un proceso es un programa en ejecución activa. Cuando haces doble clic en un archivo .exe, el SO crea un proceso. Cada proceso tiene: su propio espacio de memoria aislado, identificador único (PID - Process ID), estado actual, recursos asignados (archivos abiertos, conexiones de red), contexto de CPU (registros, contador de programa). Un mismo programa puede tener múltiples procesos (ejemplo: abrir 3 ventanas de Chrome = 3 procesos).",
      "Estados de un proceso (diagrama de 5 estados): New/Nuevo (proceso recién creado, aún no cargado en memoria), Ready/Listo (cargado en RAM, esperando su turno de CPU), Running/En ejecución (actualmente usando CPU), Blocked/Bloqueado (esperando evento externo: I/O de disco, input de usuario, respuesta de red), Terminated/Terminado (finalizó ejecución, esperando limpieza). Las transiciones entre estados son manejadas por el planificador del kernel.",
      "El Planificador de Procesos (Scheduler): Componente del kernel que decide QUÉ proceso ejecutar y CUÁNDO. En sistemas multi-core, asigna procesos a diferentes núcleos de CPU. Objetivos: maximizar uso de CPU, minimizar tiempo de espera, ser justo con todos los procesos, dar buena respuesta a procesos interactivos (GUI).",
      "Algoritmos de planificación clásicos: FCFS (First-Come First-Served - el primero en llegar se ejecuta primero, simple pero puede causar convoy effect). SJF (Shortest Job First - ejecuta primero el proceso más corto, óptimo en teoría pero requiere conocer tiempo de ejecución). Round Robin (cada proceso recibe quantum de tiempo fijo (ej: 10ms), luego va al final de la cola, justo y usado en sistemas interactivos). Priority Scheduling (procesos con mayor prioridad se ejecutan primero, riesgo de starvation para baja prioridad).",
      "Algoritmos modernos: CFS (Completely Fair Scheduler - usado en Linux, asigna tiempo de CPU proporcional a todos los procesos), Multi-Level Feedback Queue (múltiples colas con diferentes prioridades, procesos se mueven entre colas según comportamiento), Real-Time Scheduling (para RTOS, garantiza tiempos de respuesta determinísticos).",
      "Context Switch (cambio de contexto): Cuando el scheduler cambia de proceso, debe: guardar el estado completo del proceso actual (registros CPU, contador de programa, puntero de pila), cargar el estado del siguiente proceso, actualizar tablas de memoria virtual, limpiar caché TLB. Esto toma tiempo (microsegundos), por eso demasiados context switches reducen rendimiento.",
      "Hilos (Threads - subprocesos): Unidades de ejecución más ligeras dentro de un proceso. Múltiples hilos del mismo proceso comparten: espacio de memoria, archivos abiertos, variables globales. Pero cada hilo tiene: su propia pila, registros de CPU, contador de programa. Ventajas: más rápidos de crear que procesos, context switch entre hilos es más rápido, comunicación entre hilos es directa (memoria compartida). Ejemplos: navegador web usa hilos para cada pestaña, editor de video usa hilos para preview, encoding, interfaz.",
      "Comunicación entre procesos (IPC): Pipes (flujo unidireccional de datos), Message Queues (cola de mensajes), Shared Memory (memoria compartida - más rápido), Semaphores (sincronización), Sockets (comunicación red). Sincronización: Mutex (mutual exclusion - solo un hilo accede a recurso), Deadlock (dos procesos esperan recursos del otro infinitamente - el SO debe detectar y resolver). Herramientas de monitoreo: Task Manager (Windows), Activity Monitor (macOS), top/htop (Linux).",
    ],
  },
  {
    id: "memory",
    name: "Gestión de Memoria",
    color: "purple",
    position: { x: 15, y: 60 },
    size: 90,
    description: "Organizando el espacio vital de los programas",
    character: "🧠",
    content: [
      "La memoria RAM (Random Access Memory) es el espacio de trabajo temporal de la computadora. Es limitada (típicamente 4-32GB en computadoras modernas) y volátil (se borra al apagar). El sistema operativo debe gestionar eficientemente este recurso crítico entre: el propio kernel, decenas o cientos de procesos activos, archivos cacheados para acceso rápido, buffers de dispositivos. Una mala gestión causa lentitud extrema o crashes.",
      "Jerarquía de memoria (de más rápida a más lenta): Registros CPU (ns - nanosegundos), Caché L1/L2/L3 (ns - dentro del CPU), RAM (ns a μs - micros), SSD (μs), HDD (ms - milisegundos). El SO optimiza moviendo datos frecuentes hacia niveles más rápidos (caching).",
      "Memoria Virtual: Abstracción que permite que cada proceso 'crea' tener toda la RAM para sí mismo. El SO crea un espacio de direcciones virtual para cada proceso (en sistemas de 64 bits, puede ser hasta 256TB virtuales, aunque la RAM física sea solo 16GB). Beneficios: aislamiento entre procesos (un proceso no puede acceder a memoria de otro), permite ejecutar programas más grandes que la RAM disponible usando swap/pagefile, simplifica programación (direcciones siempre empiezan en 0x00000000).",
      "Paginación: Técnica moderna de gestión de memoria. Divide la memoria física en bloques de tamaño fijo llamados 'frames' (típicamente 4KB). Divide la memoria virtual en 'páginas' del mismo tamaño. El MMU (Memory Management Unit - hardware en CPU) traduce direcciones virtuales a físicas usando Page Table. Ventajas: elimina fragmentación externa, permite memoria virtual eficiente, facilita protección y compartición de memoria. Page Fault: cuando proceso accede a página no en RAM, el SO la carga desde disco (swap).",
      "Tabla de Páginas: Estructura de datos que mapea páginas virtuales a frames físicos. Cada proceso tiene su propia tabla. Contiene: dirección física del frame, bits de protección (lectura/escritura/ejecución), bit de presencia (está en RAM o en disco), bit de modificación (dirty bit - página fue modificada), bit de referencia (usado para algoritmos de reemplazo). TLB (Translation Lookaside Buffer): caché de hardware que acelera traducción de direcciones.",
      "Swap Space / Page File: Espacio en disco usado como extensión de RAM. Linux: partición swap. Windows: archivo pagefile.sys. Cuando RAM está llena, el SO mueve páginas menos usadas al swap (swapping out). Si se necesitan luego, las carga de vuelta (swapping in). Problema: disco es 1000x más lento que RAM → demasiado swapping causa 'thrashing' (sistema pasa más tiempo swapping que ejecutando).",
      "Algoritmos de reemplazo de páginas: FIFO (First In First Out - reemplaza página más antigua, simple pero subóptimo), LRU (Least Recently Used - reemplaza página menos usada recientemente, óptimo pero costoso de implementar), Clock/Second Chance (aproximación eficiente de LRU), Working Set (mantiene páginas activamente usadas en RAM). Objetivo: minimizar page faults.",
      "Segmentación: Técnica que divide memoria según estructura lógica del programa: Code Segment (código ejecutable, solo lectura), Data Segment (variables globales inicializadas), BSS Segment (variables no inicializadas), Heap (memoria dinámica - malloc/new), Stack (variables locales, llamadas a funciones - crece hacia abajo). Cada segmento puede crecer independientemente. Protección: cada segmento tiene permisos (read/write/execute). Problema: fragmentación externa. Solución moderna: combinar segmentación + paginación.",
    ],
  },
  {
    id: "io-management",
    name: "Gestión de E/S",
    color: "green",
    position: { x: 25, y: 40 },
    size: 88,
    description: "Controlando la comunicación con dispositivos",
    character: "🖥️",
    content: [
      "La gestión de Entrada/Salida (I/O - Input/Output) es el subsistema del SO que controla toda la comunicación entre la CPU/memoria y dispositivos periféricos: teclado, ratón, monitor, impresoras, discos duros, SSDs, tarjetas de red, USB, etc. Es crítico porque los dispositivos operan a velocidades vastamente diferentes (teclado: bytes/segundo, SSD: gigabytes/segundo).",
      "Categorías de dispositivos I/O: Dispositivos de bloques (almacenan info en bloques fijos - discos duros, SSDs, USBs - acceso aleatorio), Dispositivos de caracteres (flujo de caracteres secuencial - teclado, ratón, puerto serial - acceso secuencial), Dispositivos de red (envían/reciben paquetes - tarjeta Ethernet, WiFi - protocolos especiales).",
      "Device Drivers (Controladores): Software especializado que actúa como traductor entre el SO genérico y hardware específico. El kernel habla con una interfaz estándar, el driver traduce a comandos específicos del hardware (ejemplo: comandos SCSI para disco). Cada dispositivo necesita su driver. En Linux están en /lib/modules/, en Windows en C:\\Windows\\System32\\drivers\\. Drivers mal programados son causa principal de kernel panics/BSOD.",
      "Técnicas de I/O - Polling (Programmed I/O): CPU consulta repetidamente el estado del dispositivo en un bucle. Ventaja: simple. Desventaja: desperdicia ciclos de CPU. Ejemplo: while(!device_ready) { /* esperar */ } read_data(). Solo útil para dispositivos muy rápidos o sistemas simples.",
      "Técnicas de I/O - Interrupciones: Dispositivo envía señal eléctrica (IRQ - Interrupt Request) a CPU cuando está listo. CPU detiene lo que está haciendo, guarda contexto, ejecuta ISR (Interrupt Service Routine), restaura contexto y continúa. Más eficiente que polling - CPU hace trabajo útil mientras espera. Tabla de vectores de interrupción mapea IRQ número a ISR correspondiente.",
      "Técnicas de I/O - DMA (Direct Memory Access): Hardware especializado (DMA controller) transfiere datos directamente entre dispositivo y memoria RAM sin involucrar CPU. CPU solo inicia transferencia, luego hace otro trabajo. Cuando DMA termina, envía interrupción. Crítico para dispositivos de alta velocidad (discos, red, video). Ejemplo: transferir 100MB de disco a RAM → con CPU tomaría millones de ciclos, con DMA la CPU queda libre.",
      "Buffering: Área de memoria temporal que almacena datos durante transferencia. Razones: compensar diferencia de velocidad (dispositivo lento/rápido), permitir que procesos continúen mientras I/O ocurre en background, reducir número de operaciones físicas. Tipos: Single buffering (un buffer), Double buffering (dos buffers - mientras uno se llena, otro se procesa - usado en gráficos), Circular buffer (cola circular - streaming).",
      "Spooling (Simultaneous Peripheral Operations OnLine): Técnica para dispositivos que solo un proceso puede usar a la vez (impresora). Jobs se encolan en disco, un daemon los procesa secuencialmente. Ejemplo: 5 usuarios imprimen → documentos van a cola de impresión (spool) → print spooler los envía uno por uno. Ventaja: procesos no esperan, continúan inmediatamente. Usado en: impresión, batch processing, email (mail spool).",
    ],
  },
  {
    id: "file-management",
    name: "Gestión de Archivos",
    color: "orange",
    position: { x: 45, y: 45 },
    size: 93,
    description: "Organizando el universo de datos",
    character: "📁",
    content: [
      "El sistema de archivos (File System) es la estructura que el SO usa para organizar, almacenar y recuperar datos en dispositivos de almacenamiento. Proporciona: jerarquía de directorios/carpetas, nombres para archivos, metadata (permisos, fechas, tamaños), métodos para acceder y modificar datos. Sin sistema de archivos, el disco sería solo una secuencia gigante de bytes sin estructura.",
      "Estructura jerárquica: Directorios/Carpetas (contenedores que agrupan archivos y otros directorios), Archivos (unidad básica de datos con nombre, extensión indica tipo). Árbol de directorios: raíz (C:\\ en Windows, / en Linux/macOS), ramas (subdirectorios), hojas (archivos). Rutas: absolutas (desde raíz: /home/user/document.txt) o relativas (desde ubicación actual: ../images/photo.jpg).",
      "Operaciones fundamentales con archivos: Create (crear nuevo archivo), Open (abrir para lectura/escritura), Read (leer contenido), Write (escribir/modificar datos), Seek (mover posición de lectura/escritura), Close (cerrar y liberar recursos), Delete (eliminar permanentemente), Rename (cambiar nombre), Copy (duplicar), Move (cambiar ubicación). Cada operación requiere permisos adecuados.",
      "Tipos de sistemas de archivos: FAT32 (File Allocation Table - antiguo de Windows 95, simple, compatible universalmente, límites: 4GB por archivo, sin permisos, sin journaling), exFAT (Extended FAT - para USBs grandes, sin límite de 4GB, simple), NTFS (New Technology File System - Windows moderno, archivos enormes, permisos ACL, cifrado EFS, journaling, compresión), ext4 (Fourth Extended - Linux estándar, journaling, extents, backward compatible, muy estable), Btrfs (B-tree FS - Linux moderno, copy-on-write, snapshots, RAID nativo, checksums), XFS (high-performance para servidores Linux), APFS (Apple File System - macOS/iOS, optimizado para SSD, cifrado nativo, snapshots, clonación instantánea).",
      "Metadata de archivos: Información sobre el archivo almacenada por el FS. Incluye: Nombre y extensión, Tamaño en bytes, Fecha de creación, Fecha de última modificación, Fecha de último acceso, Propietario (usuario/grupo en sistemas Unix), Permisos de acceso, Atributos especiales (oculto, solo lectura, sistema, comprimido, cifrado), Tipo de archivo, Ubicación física en disco (bloques/clusters), Checksum (en sistemas avanzados como Btrfs/ZFS).",
      "Permisos y seguridad: Unix/Linux usa modelo rwx (read/write/execute) para User/Group/Others. Ejemplo: -rwxr-xr-- significa: propietario puede leer/escribir/ejecutar, grupo puede leer/ejecutar, otros solo pueden leer. Windows usa ACL (Access Control Lists) más complejas con permisos granulares. Comandos: chmod (cambiar permisos Unix), chown (cambiar propietario), icacls (Windows ACL).",
      "Journaling: Característica de seguridad que lleva un registro (journal) de cambios antes de aplicarlos al sistema de archivos. Si el sistema se apaga inesperadamente, puede recuperar estado consistente leyendo el journal. Tipos: Write-ahead logging (registra antes de aplicar), Copy-on-write (Btrfs/ZFS - nunca sobreescribe datos). Previene corrupción después de crashes.",
      "Fragmentación y desfragmentación: En HDD, archivos se almacenan en bloques físicos. Fragmentación ocurre cuando bloques de un archivo están esparcidos por el disco (ralentiza acceso). Desfragmentación reorganiza bloques contiguamente. En SSD: la desfragmentación NO es necesaria (acceso aleatorio igual de rápido) y reduce vida útil. NTFS y ext4 minimizan fragmentación automáticamente. Comandos: defrag (Windows), e4defrag (Linux ext4).",
    ],
  },
  {
    id: "security",
    name: "Seguridad y Protección",
    color: "blue",
    position: { x: 65, y: 50 },
    size: 97,
    description: "Defendiendo el reino digital",
    character: "🛡️",
    content: [
      "Seguridad vs Protección: La SEGURIDAD se refiere a defender el sistema contra amenazas externas (hackers, malware, ataques de red). La PROTECCIÓN controla el acceso interno a recursos entre usuarios y procesos legítimos del sistema. Ambas son esenciales para un SO robusto. El kernel es responsable de aplicar políticas de seguridad y protección.",
      "Autenticación (¿Quién eres?): Proceso de verificar la identidad de un usuario antes de dar acceso. Métodos: Contraseñas (algo que sabes - más común, vulnerable a ataques de diccionario, brute force, phishing), Biometría (algo que eres - huella dactilar, reconocimiento facial, iris, voz - más seguro pero costoso), Tokens/Smart cards (algo que tienes - llave física, app autenticadora, USB security key), MFA/2FA (Multi-Factor Authentication - combina 2 o más métodos - muy seguro).",
      "Autorización (¿Qué puedes hacer?): Una vez autenticado, determina qué recursos puede acceder y qué operaciones puede realizar. Modelos: DAC (Discretionary Access Control - propietario del recurso decide quién accede), MAC (Mandatory Access Control - sistema aplica políticas fijas, usado en sistemas de alta seguridad militar), RBAC (Role-Based Access Control - permisos basados en roles/puestos, escalable para organizaciones).",
      "Control de acceso a archivos: Unix/Linux: permisos rwx (read/write/execute) para User/Group/Others. Cada archivo tiene 9 bits de permisos. Comando ls -l muestra: -rwxr-xr-- significa propietario puede todo, grupo puede leer/ejecutar, otros solo leer. chmod modifica permisos. Windows ACL: listas detalladas de control de acceso por usuario/grupo con permisos granulares (Full Control, Modify, Read, Write, Execute, etc.). icacls gestiona ACLs.",
      "Anillos de protección del CPU: Arquitectura x86 define 4 anillos (Ring 0-3), aunque SO modernos solo usan 2. Ring 0 (Kernel mode): acceso total al hardware, puede ejecutar instrucciones privilegiadas, kernel y drivers corren aquí. Ring 3 (User mode): acceso restringido, aplicaciones normales corren aquí, necesitan syscalls para operaciones privilegiadas. Separación evita que aplicaciones crasheen el sistema.",
      "Aislamiento de procesos: Cada proceso tiene espacio de memoria virtual aislado gracias a MMU (Memory Management Unit). Proceso A no puede leer/escribir memoria de Proceso B. Protecciones: DEP/NX (Data Execution Prevention/No eXecute - marca páginas de datos como no ejecutables para prevenir buffer overflow), ASLR (Address Space Layout Randomization - randomiza direcciones de memoria para dificultar exploits), Sandboxing (ejecutar aplicaciones en entorno aislado - usado en navegadores, Android apps).",
      "Amenazas comunes: Malware (virus, trojanos, ransomware, spyware), Ataques de red (DDoS, Man-in-the-Middle, packet sniffing), Escalación de privilegios (explotar bugs para obtener acceso root/admin), Rootkits (malware que opera a nivel kernel, muy difícil de detectar), Zero-day exploits (vulnerabilidades desconocidas sin parche). Defensa: antivirus, firewall, actualizaciones de seguridad, principio de mínimo privilegio.",
      "Características modernas de seguridad: SELinux/AppArmor (Linux - MAC policies), Windows Defender (antivirus integrado), Firewall de SO (filtrado de paquetes de red), Cifrado de disco completo (BitLocker en Windows, FileVault en macOS, LUKS en Linux), Secure Boot (UEFI - verificación de firmas digitales en arranque), UAC (User Account Control - Windows pide confirmación para acciones privilegiadas), sudo (Linux - ejecutar comandos como superusuario temporalmente).",
    ],
  },
  {
    id: "communications",
    name: "Comunicaciones",
    color: "cyan",
    position: { x: 50, y: 30 },
    size: 86,
    description: "Conectando procesos y sistemas",
    character: "📡",
    content: [
      "Los sistemas de comunicación en un SO permiten el intercambio de información entre: procesos en la misma máquina (IPC - Inter-Process Communication), procesos en diferentes máquinas conectadas por red, hilos dentro del mismo proceso. Son esenciales para aplicaciones modernas que requieren cooperación, concurrencia y conectividad.",
      "IPC (Comunicación entre procesos) - Pipes: Canal unidireccional de comunicación. Pipe anónimo (solo entre procesos relacionados - padre/hijo): comando1 | comando2 en shell. Named Pipe/FIFO (entre cualquier proceso): mkfifo en Linux. Datos fluyen como stream de bytes. Ventaja: simple. Desventaja: unidireccional, solo comunicación secuencial.",
      "IPC - Colas de Mensajes: Buzón donde procesos depositan y reciben mensajes estructurados. Cada mensaje tiene tipo y contenido. Comunicación bidireccional, asíncrona (emisor no espera a receptor). POSIX message queues (Linux), System V msg queues. Ventaja: desacopla emisor y receptor. Uso: sistemas distribuidos, arquitecturas de microservicios.",
      "IPC - Memoria Compartida: Región de RAM que múltiples procesos pueden acceder directamente. Método MÁS RÁPIDO de IPC (no hay copia de datos, acceso directo). Problema: requiere sincronización (semáforos/mutex) para evitar race conditions. shm_open() en POSIX, CreateFileMapping() en Windows. Uso: bases de datos en memoria, procesamiento de video en tiempo real.",
      "Sincronización - Semáforos: Variable especial que controla acceso a recurso compartido. Semáforo binario (mutex - mutual exclusion): solo 0 o 1, asegura que solo un proceso accede al recurso. Semáforo contador: permite N procesos simultáneos. Operaciones: wait/P (decrementar, bloquea si es 0), signal/V (incrementar). Previene race conditions y garantiza exclusión mutua.",
      "Comunicación en Red - Pila TCP/IP: El SO implementa stack completo de protocolos de red. Capas: Aplicación (HTTP, FTP, SMTP, DNS), Transporte (TCP confiable orientado a conexión, UDP rápido sin garantías), Red (IP - enrutamiento de paquetes), Enlace (Ethernet, WiFi - transmisión física). Kernel gestiona todo el procesamiento de paquetes.",
      "Sockets: Abstracción que representa un endpoint de comunicación de red. API estándar para programar aplicaciones de red. Tipos: Stream sockets (TCP - conexión confiable, orden garantizado, usado en web, email), Datagram sockets (UDP - sin conexión, rápido, usado en streaming, DNS, juegos online). Funciones: socket() (crear), bind() (asociar a puerto), listen()/accept() (servidor), connect() (cliente), send()/recv() (transferir datos).",
      "Protocolos de aplicación comunes: HTTP/HTTPS (navegación web, APIs REST), FTP/SFTP (transferencia de archivos), SMTP/POP3/IMAP (email), SSH (acceso remoto seguro), DNS (resolución de nombres de dominio), DHCP (asignación automática de IPs), NTP (sincronización de tiempo). El SO proporciona bibliotecas y servicios para implementar estos protocolos. Seguridad: TLS/SSL para cifrado, IPSec para VPNs, firewalls para filtrado.",
    ],
  },
  {
    id: "resources",
    name: "Gestión de Recursos",
    color: "magenta",
    position: { x: 40, y: 85 },
    size: 89,
    description: "Distribuyendo poder computacional",
    character: "⚖️",
    content: [
      "El SO actúa como administrador supremo de TODOS los recursos computacionales: CPU (tiempo de procesamiento), Memoria RAM (espacio de trabajo), Almacenamiento (discos, SSDs), Dispositivos de E/S (teclado, ratón, impresora, red), Energía (especialmente crítico en móviles). Debe distribuir estos recursos limitados entre procesos competidores de forma justa, eficiente y segura.",
      "Objetivos de la gestión de recursos: Fairness (justicia - todos los procesos reciben oportunidad equitativa), Efficiency (eficiencia - maximizar utilización de recursos, minimizar desperdicio), Response time (tiempo de respuesta - aplicaciones interactivas responden rápido), Throughput (rendimiento - maximizar trabajo completado por unidad de tiempo), Evitar starvation (inanición - ningún proceso espera indefinidamente).",
      "Asignación de CPU: El planificador decide qué proceso ejecutar en cada núcleo y por cuánto tiempo. Considera: prioridad del proceso, tiempo que ya usó CPU, si es proceso interactivo (mayor prioridad) o batch, afinidad de CPU (preferencia por cierto núcleo). En sistemas multi-core modernos (4, 8, 16+ núcleos), el scheduler distribuye procesos entre núcleos para balancear carga. Hyper-Threading/SMT permite que cada núcleo físico ejecute 2 hilos simultáneamente.",
      "Asignación de Memoria: El gestor de memoria asigna RAM a procesos según demanda. Estrategias: First-fit (primera región suficientemente grande), Best-fit (región más pequeña que sirva), Worst-fit (región más grande). Problemas: Fragmentación externa (espacios libres pequeños dispersos), Fragmentación interna (espacio asignado pero no usado). Soluciones: paginación, compactación. OOM Killer (Linux): mata procesos si RAM se agota completamente.",
      "Deadlock (Interbloqueo): Situación donde dos o más procesos están esperando indefinidamente recursos retenidos mutuamente. Ejemplo clásico: Proceso A tiene Recurso 1, necesita Recurso 2. Proceso B tiene Recurso 2, necesita Recurso 1. Ambos esperan eternamente. Condiciones necesarias (todas deben cumplirse): Mutual exclusion (recurso no compartible), Hold and wait (retener mientras espera otros), No preemption (recurso no puede quitarse forzosamente), Circular wait (cadena circular de espera).",
      "Estrategias contra Deadlock: Prevención (eliminar alguna de las 4 condiciones necesarias - ejemplo: ordenar recursos globalmente), Evitación (algoritmo del banquero - verifica si asignar recurso podría causar deadlock futuro, solo asigna si sistema queda en estado seguro), Detección y recuperación (permitir deadlocks, detectarlos con grafo de asignación de recursos, romperlos abortando procesos o quitando recursos), Ignorar (política del avestruz - asumir que deadlocks son raros, reiniciar si ocurre - usada en muchos SO por simplicidad).",
      "Balanceo de carga: En sistemas multi-core: distribuir procesos equitativamente entre núcleos para maximizar paralelismo. Evitar que un núcleo esté 100% ocupado mientras otros están idle. Work stealing: núcleos idle roban tareas de colas de núcleos ocupados. En clusters/data centers: distribuir tareas entre múltiples servidores. Load balancer redirige peticiones al servidor menos cargado. Métricas: CPU usage, memoria disponible, latencia de red.",
      "Resource quotas y límites: SO puede imponer límites por usuario o proceso. Linux: ulimit (límites de archivos abiertos, RAM, CPU), cgroups (control groups - limitar CPU, memoria, I/O por grupo de procesos - base de Docker). Windows: Job Objects (limitar recursos de conjunto de procesos). Prioridades: Nice values en Linux (-20 highest priority a 19 lowest), Windows priority classes (Real-time, High, Above Normal, Normal, Below Normal, Low). Uso: evitar que un proceso acapare todos los recursos.",
    ],
  },
  {
    id: "user-interface",
    name: "Interfaz con el Usuario",
    color: "purple",
    position: { x: 20, y: 85 },
    size: 94,
    description: "El puente entre humanos y máquinas",
    character: "👤",
    content: [
      "La interfaz con el usuario es el medio por el cual humanos y computadoras se comunican. Es la capa más visible del SO - todo lo demás (kernel, gestión de memoria, procesos) es invisible pero la interfaz es lo que todos ven y usan diariamente. Dos paradigmas principales: GUI (Graphical User Interface - interfaz gráfica) y CLI (Command Line Interface - línea de comandos).",
      "GUI (Interfaz Gráfica de Usuario): Basada en elementos visuales manipulables con ratón/touch. Componentes: Windows (ventanas - contenedores de aplicaciones), Icons (iconos - representaciones visuales de archivos/programas), Menus (menús - listas de comandos organizadas), Pointer (puntero/cursor - indica posición del ratón). Paradigma WIMP. Ventajas: intuitivo (fácil de aprender), visual (ver archivos, imágenes), multitarea visible (múltiples ventanas). Desventajas: consume más recursos, menos eficiente para tareas repetitivas.",
      "Ejemplos de GUI: Windows Explorer (gestor de archivos de Windows - iconos, vista de carpetas, barra de navegación), macOS Finder (equivalente en Mac - integración con Dock, Spotlight), GNOME (entorno de escritorio Linux - moderno, minimalista), KDE Plasma (Linux - altamente personalizable), Xfce (Linux - ligero, rápido). Componentes comunes: barra de tareas, menú inicio, notificaciones, widgets, gestor de ventanas.",
      "CLI (Interfaz de Línea de Comandos): Basada en texto donde usuarios escriben comandos. Terminal/consola muestra texto. Usuario escribe comando → Shell lo interpreta → ejecuta programa → muestra resultado. Ventajas: muy eficiente (comandos rápidos), potente (combinación de comandos con pipes), scriptable (automatización), usa pocos recursos, acceso completo al sistema. Desventajas: curva de aprendizaje empinada, requiere memorizar comandos, menos intuitivo para principiantes.",
      "Shells populares: Bash (Bourne Again Shell - estándar en Linux, scripting potente, variables de entorno), Zsh (Z Shell - similar a Bash pero con mejoras: autocompletado inteligente, temas, plugins - default en macOS moderno), Fish (Friendly Interactive Shell - sintaxis moderna, autosugerencias out-of-the-box), PowerShell (Windows - orientado a objetos, integración profunda con Windows, cmdlets), CMD (Command Prompt - Windows antiguo, limitado pero presente en todo Windows).",
      "Comandos CLI esenciales: Navegación: ls/dir (listar archivos), cd (cambiar directorio), pwd (mostrar directorio actual). Archivos: cp/copy (copiar), mv/move (mover), rm/del (eliminar), mkdir (crear carpeta), cat/type (ver contenido). Sistema: ps/tasklist (procesos), kill/taskkill (terminar proceso), top/htop (monitor de recursos), df/diskpart (info de discos). Red: ping (probar conectividad), ifconfig/ipconfig (info de red), ssh (acceso remoto), curl/wget (descargar).",
      "Scripting y automatización: Shells permiten escribir scripts - archivos de texto con secuencia de comandos. Bash script (.sh): #!/bin/bash, variables, loops, condicionales, funciones. PowerShell (.ps1): similar pero orientado a objetos. Usos: automatizar tareas repetitivas (backups, procesamiento de archivos), configurar sistemas, DevOps (deployment, CI/CD), administración de servidores. Ejemplo: script que hace backup diario de directorio importante a las 2am.",
      "Evolución e híbridos: Interfaces modernas combinan GUI y CLI. Terminal integrado en GUI (GNOME Terminal, Windows Terminal). VSCode (editor) con terminal integrada. Gestores de archivos con preview. Touch interfaces (tablets, smartphones - gestos táctiles, teclado virtual). Interfaces de voz (Siri, Cortana, Google Assistant - comandos de voz). Realidad Virtual/Aumentada (interfaces espaciales 3D - futuro). Accesibilidad: lectores de pantalla, alto contraste, magnificación, control por voz para usuarios con discapacidades.",
    ],
  },
];

// Estado global
let completedPlanets = new Set();
let currentPlanet = null;

// Inicialización al cargar la página
document.addEventListener("DOMContentLoaded", () => {
  initStarField();
  renderPlanets();
  renderConnectionLines();
  setupModalEvents();
  updateProgress();
});

// Campo de estrellas animado
function initStarField() {
  const canvas = document.getElementById("starfield");
  const ctx = canvas.getContext("2d");

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const stars = [];
  for (let i = 0; i < 200; i++) {
    stars.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: Math.random() * 2,
      speed: Math.random() * 0.5,
    });
  }

  function animate() {
    ctx.fillStyle = "rgba(10, 15, 30, 0.1)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    stars.forEach((star) => {
      ctx.fillStyle = `rgba(0, 255, 255, ${Math.random() * 0.5 + 0.5})`;
      ctx.beginPath();
      ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
      ctx.fill();

      star.y += star.speed;
      if (star.y > canvas.height) {
        star.y = 0;
        star.x = Math.random() * canvas.width;
      }
    });

    requestAnimationFrame(animate);
  }

  animate();

  window.addEventListener("resize", () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  });
}

// Renderizar planetas
function renderPlanets() {
  const container = document.getElementById("planets-container");

  planetsData.forEach((planet, index) => {
    const wrapper = document.createElement("div");
    wrapper.className = "planet-wrapper";
    wrapper.style.left = `${planet.position.x}%`;
    wrapper.style.top = `${planet.position.y}%`;
    wrapper.style.animationDelay = `${index * 0.15}s`;

    // Anillo orbital
    const ring = document.createElement("div");
    ring.className = `planet-ring ${planet.color}`;
    ring.style.width = `${planet.size * 1.8}px`;
    ring.style.height = `${planet.size * 1.8}px`;
    ring.style.left = "50%";
    ring.style.top = "50%";
    ring.style.transform = "translate(-50%, -50%)";

    // Planeta
    const planetDiv = document.createElement("div");
    planetDiv.className = `planet ${planet.color}`;
    planetDiv.style.width = `${planet.size}px`;
    planetDiv.style.height = `${planet.size}px`;

    // Brillo interno
    const innerGlow = document.createElement("div");
    innerGlow.className = "planet-inner-glow";

    // Nombre
    const name = document.createElement("div");
    name.className = "planet-name";
    name.textContent = planet.name;

    planetDiv.appendChild(innerGlow);
    wrapper.appendChild(ring);
    wrapper.appendChild(planetDiv);
    wrapper.appendChild(name);

    // Evento click
    wrapper.addEventListener("click", () => openPlanetModal(planet));

    container.appendChild(wrapper);
  });
}

// Renderizar líneas de conexión
function renderConnectionLines() {
  const svg = document.getElementById("connection-lines");

  planetsData.slice(0, -1).forEach((planet, i) => {
    const next = planetsData[i + 1];
    const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
    line.setAttribute("x1", `${planet.position.x}%`);
    line.setAttribute("y1", `${planet.position.y}%`);
    line.setAttribute("x2", `${next.position.x}%`);
    line.setAttribute("y2", `${next.position.y}%`);
    svg.appendChild(line);
  });
}

// Abrir modal del planeta
function openPlanetModal(planet) {
  currentPlanet = planet;
  const modal = document.getElementById("planet-modal");
  const title = document.getElementById("modal-title");
  const description = document.getElementById("modal-description");
  const characterDiv = document.getElementById("modal-character");
  const body = document.getElementById("modal-body");

  title.textContent = planet.name;
  description.textContent = planet.description;

  // Personaje
  if (planet.character) {
    characterDiv.innerHTML = `
            <div class="modal-character-emoji">${planet.character}</div>
            <div class="modal-character-text">
                <h3>Guía del Planeta</h3>
                <p>¡Explora este mundo conmigo!</p>
            </div>
        `;
  }

  // Contenido
  body.innerHTML = "";
  planet.content.forEach((text) => {
    const section = document.createElement("div");
    section.className = "modal-section";
    section.innerHTML = `<p>${text}</p>`;
    body.appendChild(section);
  });

  modal.classList.add("active");
  document.body.style.overflow = "hidden";
}

// Cerrar modal
function closeModal() {
  const modal = document.getElementById("planet-modal");
  modal.classList.remove("active");
  document.body.style.overflow = "auto";

  if (currentPlanet) {
    completedPlanets.add(currentPlanet.id);
    markPlanetCompleted(currentPlanet.id);
    updateProgress();
    currentPlanet = null;
  }
}

// Marcar planeta como completado
function markPlanetCompleted(planetId) {
  const planetWrappers = document.querySelectorAll(".planet-wrapper");
  planetWrappers.forEach((wrapper) => {
    const planetData = planetsData.find((p) => {
      const pos =
        wrapper.style.left === `${p.position.x}%` &&
        wrapper.style.top === `${p.position.y}%`;
      return pos && p.id === planetId;
    });

    if (planetData) {
      const planet = wrapper.querySelector(".planet");
      if (!wrapper.querySelector(".planet-completion-badge")) {
        const badge = document.createElement("div");
        badge.className = "planet-completion-badge";
        badge.textContent = "✓";
        planet.appendChild(badge);
      }
    }
  });
}

// Actualizar progreso
function updateProgress() {
  const progressText = document.getElementById("progress-text");
  progressText.textContent = `${completedPlanets.size}/${planetsData.length} Planetas Explorados`;
}

// Configurar eventos del modal
function setupModalEvents() {
  const modal = document.getElementById("planet-modal");
  const backdrop = modal.querySelector(".modal-backdrop");
  const closeBtn = document.getElementById("modal-close");
  const completeBtn = document.getElementById("modal-complete");

  backdrop.addEventListener("click", closeModal);
  closeBtn.addEventListener("click", closeModal);
  completeBtn.addEventListener("click", closeModal);

  // Cerrar con ESC
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("active")) {
      closeModal();
    }
  });
}
