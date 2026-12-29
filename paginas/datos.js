window.T={
"CCNA 1: fundamentos":[
["Acceso y claves","Protege consola y modo privilegiado.","enable secret Clave123\nline console 0\n password Clave123\n login\nservice password-encryption","user-interface console 0\n authentication-mode password\n set authentication password cipher Clave@123"],
["SSH","Acceso remoto cifrado.","hostname R1\nip domain-name lab.cl\ncrypto key generate rsa general-keys modulus 2048\nusername admin secret Clave123\nline vty 0 4\n transport input ssh\n login local\nip ssh version 2","rsa local-key-pair create\nstelnet server enable\naaa\n local-user admin password irreversible-cipher Clave@123\n local-user admin service-type ssh\n local-user admin privilege level 15\n quit\nuser-interface vty 0 4\n authentication-mode aaa\n protocol inbound ssh\n quit\nssh user admin authentication-type password\nssh user admin service-type stelnet"],
["IPv6","Activa IPv6 y asigna dirección.","ipv6 unicast-routing\ninterface g0/0\n ipv6 address 2001:db8:1::1/64\n no shutdown","ipv6\ninterface GigabitEthernet0/0/0\n ipv6 enable\n ipv6 address 2001:db8:1::1 64"],
["Verificación","Lo primero al buscar fallas.","show ip interface brief\nshow running-config\nshow ip route\nping 192.168.1.1","display ip interface brief\ndisplay current-configuration\ndisplay ip routing-table\nping 192.168.1.1"]],
"CCNA 2: switching y enrutamiento":[
["VLAN y troncal","Separa dominios de broadcast.","vlan 10\n name VENTAS\ninterface f0/1\n switchport mode access\n switchport access vlan 10\ninterface g0/1\n switchport mode trunk","vlan 10\n description VENTAS\ninterface GigabitEthernet0/0/1\n port link-type access\n port default vlan 10\ninterface GigabitEthernet0/0/24\n port link-type trunk\n port trunk allow-pass vlan 10"],
["Inter-VLAN","Router-on-a-stick con subinterfaces.","interface g0/0.10\n encapsulation dot1Q 10\n ip address 192.168.10.1 255.255.255.0\ninterface g0/0\n no shutdown","interface GigabitEthernet0/0/0.10\n dot1q termination vid 10\n ip address 192.168.10.1 24\n arp broadcast enable"],
["STP","Evita bucles de capa 2.","spanning-tree mode rapid-pvst\nspanning-tree vlan 10 root primary","stp mode rstp\nstp root primary"],
["EtherChannel","Agrupa enlaces con LACP.","interface range g0/1 - 2\n channel-group 1 mode active\ninterface port-channel 1\n switchport mode trunk","interface Eth-Trunk1\n mode lacp\n port link-type trunk\n port trunk allow-pass vlan 10\ninterface GigabitEthernet0/0/1\n eth-trunk 1"],
["DHCP","Entrega direcciones automáticamente.","ip dhcp excluded-address 192.168.10.1 192.168.10.10\nip dhcp pool LAN10\n network 192.168.10.0 255.255.255.0\n default-router 192.168.10.1\n dns-server 8.8.8.8","dhcp enable\nip pool LAN10\n network 192.168.10.0 mask 24\n gateway-list 192.168.10.1\n dns-list 8.8.8.8\n excluded-ip-address 192.168.10.2 192.168.10.10\ninterface GigabitEthernet0/0/0\n dhcp select global"],
["Gateway redundante","Cisco usa HSRP; en Huawei se usa VRRP.","interface g0/0\n standby version 2\n standby 1 ip 192.168.10.254\n standby 1 priority 110\n standby 1 preempt","interface GigabitEthernet0/0/0\n vrrp vrid 1 virtual-ip 192.168.10.254\n vrrp vrid 1 priority 120"],
["Seguridad de puerto","Limita las MAC por puerto.","interface f0/1\n switchport mode access\n switchport port-security\n switchport port-security maximum 2\n switchport port-security mac-address sticky","interface GigabitEthernet0/0/1\n port-security enable\n port-security max-mac-num 2\n port-security mac-address sticky"],
["DHCP snooping","Bloquea servidores DHCP no autorizados.","ip dhcp snooping\nip dhcp snooping vlan 10\ninterface g0/1\n ip dhcp snooping trust","dhcp enable\ndhcp snooping enable\nvlan 10\n dhcp snooping enable\ninterface GigabitEthernet0/0/24\n dhcp snooping trusted"],
["Ruta por defecto","Salida para redes desconocidas.","ip route 0.0.0.0 0.0.0.0 10.0.0.2","ip route-static 0.0.0.0 0 10.0.0.2"]],
"CCNA 3: redes empresariales":[
["OSPF","Router-ID e interfaz pasiva hacia la LAN.","router ospf 1\n router-id 1.1.1.1\n network 192.168.10.0 0.0.0.255 area 0\n passive-interface g0/0","ospf 1 router-id 1.1.1.1\n silent-interface GigabitEthernet0/0/0\n area 0\n  network 192.168.10.0 0.0.0.255"],
["ACL extendida","Ejemplo: bloquear Telnet.","ip access-list extended FILTRO\n deny tcp 192.168.10.0 0.0.0.255 any eq 23\n permit ip any any\ninterface g0/0\n ip access-group FILTRO in","acl 3000\n rule deny tcp source 192.168.10.0 0.0.0.255 destination-port eq 23\ninterface GigabitEthernet0/0/0\n traffic-filter inbound acl 3000"],
["NAT con sobrecarga","Muchos equipos salen con una IP.","access-list 1 permit 192.168.10.0 0.0.0.255\ninterface g0/0\n ip nat inside\ninterface g0/1\n ip nat outside\nip nat inside source list 1 interface g0/1 overload","acl 2000\n rule permit source 192.168.10.0 0.0.0.255\ninterface GigabitEthernet0/0/1\n nat outbound 2000"],
["NTP y syslog","Hora y registros centralizados.","ntp server 10.0.0.10\nlogging host 10.0.0.10","ntp-service unicast-server 10.0.0.10\ninfo-center loghost 10.0.0.10"]],
"Servidores (laboratorio)":[
["Web","HTTP usa el puerto 80.","sudo apt update\nsudo apt install apache2\necho 'Hola' | sudo tee /var/www/html/index.html\nsudo systemctl enable --now apache2","1. Server > Config: IP fija\n2. Services > HTTP: On\n3. Editar index.html\n4. Desde un PC: navegador a la IP"],
["Correo","SMTP (25) envía; IMAP (143) o POP3 (110) reciben.","sudo apt install postfix dovecot-imapd mailutils\n# elegir Internet Site, dominio lab.cl\nsudo postconf -e 'home_mailbox = Maildir/'\n# en /etc/dovecot/conf.d/10-mail.conf:\n# mail_location = maildir:~/Maildir\nsudo systemctl restart postfix dovecot\nsudo adduser ana\necho prueba | mail -s Hola ana@lab.cl","1. Services > EMAIL: SMTP y POP3 On\n2. Dominio lab.cl > Set\n3. Crear usuarios\n4. PC > Desktop > Email: configurar y enviar"]]};

const guias = {
"1. Nombre":[
"enable abre el modo privilegiado y configure terminal permite modificar la configuración. hostname cambia el nombre que aparece en la consola.",
"system-view abre la configuración del sistema. sysname asigna el nombre que verás en la consola.",
"identity set cambia la identidad del equipo directamente. El parámetro name indica el nuevo nombre.",
"configure abre la configuración candidata. set system host-name define el nombre y commit aplica los cambios."],
"2. Interfaz":[
"interface selecciona el puerto. ip address asigna la dirección y su máscara. no shutdown habilita el puerto, aunque el enlace físico todavía depende del cable y del otro extremo.",
"interface selecciona el puerto. ip address asigna la dirección y el prefijo 24, equivalente a 255.255.255.0. undo shutdown habilita el puerto.",
"address add agrega la IP con su prefijo /24. interface indica a qué puerto se asocia. Se presupone que ether1 ya está habilitado.",
"unit 0 identifica la interfaz lógica y family inet indica IPv4. address asigna la IP con su prefijo y commit aplica el cambio."],
"3. Ruta estática":[
"ip route recibe la red de destino, su máscara y la IP del siguiente router. Los paquetes hacia esa red se reenvían a ese vecino si está disponible.",
"ip route-static indica primero la red remota y su prefijo. La última dirección identifica al vecino que recibirá los paquetes.",
"route add crea la ruta. dst-address identifica la red remota y gateway indica a qué vecino enviar los paquetes.",
"static route define el prefijo remoto. next-hop indica el vecino al que se enviará el tráfico y commit aplica la ruta."],
"4. OSPF":[
"router ospf abre el proceso 1. network selecciona las interfaces cuya IP empieza por 192.168.1 y las incorpora al área 0. El 255 de la máscara comodín deja libre el último octeto.",
"ospf abre el proceso 1 y area selecciona el área troncal. network activa OSPF en las interfaces que coinciden con los primeros tres octetos.",
"instance crea el proceso. area vincula el área troncal a ese proceso. interface-template incorpora las interfaces que coinciden con el prefijo indicado.",
"El comando vincula la interfaz lógica al área troncal. OSPF toma la red de la IP ya configurada en esa interfaz. commit aplica el cambio."],
"Acceso y claves":[
"enable secret protege el modo privilegiado. line console selecciona la consola, password define su clave y login exige ingresarla. service password-encryption oculta las claves en texto claro con una protección reversible.",
"user-interface selecciona la consola. authentication-mode exige una contraseña y set authentication password define la clave que se pedirá al entrar."],
"SSH":[
"hostname e ip domain-name identifican el equipo. crypto key genera las claves RSA del servidor y username crea la cuenta local. En las líneas VTY, transport input limita el acceso a SSH y login local consulta esa cuenta. La última línea selecciona SSH versión 2.",
"rsa crea las claves y stelnet habilita el servidor SSH. En aaa se definen la cuenta, su clave, el servicio y el nivel de privilegios. Las líneas VTY aceptan SSH con autenticación AAA. quit vuelve a la vista anterior. Las dos últimas líneas asocian el usuario a STelnet con contraseña."],
"IPv6":[
"ipv6 unicast-routing permite reenviar paquetes IPv6 entre redes. interface selecciona el puerto, ipv6 address asigna la dirección /64 y no shutdown habilita el puerto.",
"ipv6 activa el protocolo en el equipo. Dentro de la interfaz, ipv6 enable lo activa en el puerto e ipv6 address asigna la dirección con 64 bits de red."],
"Verificación":[
"El primer show resume las IP y el estado de los puertos. El segundo muestra la configuración en uso y el tercero las rutas conocidas. ping comprueba si el destino responde a mensajes ICMP.",
"El primer display resume las IP y el estado de los puertos. Los dos siguientes muestran la configuración activa y las rutas conocidas. ping comprueba si el destino responde a mensajes ICMP."],
"VLAN y troncal":[
"vlan crea o selecciona la red virtual y name la identifica. El puerto de acceso conecta al equipo final con la VLAN 10. El puerto troncal puede transportar varias VLAN entre equipos.",
"vlan selecciona la red virtual y description la identifica. default vlan asigna el tráfico sin etiqueta del puerto de acceso a la VLAN 10. allow-pass autoriza esa VLAN en el enlace troncal."],
"Inter-VLAN":[
"El sufijo .10 identifica una subinterfaz. encapsulation la asocia a las tramas con etiqueta VLAN 10. Su IP sirve de puerta de enlace. no shutdown habilita el puerto físico.",
"La subinterfaz .10 procesa las tramas de la VLAN indicada por vid. Su IP sirve de puerta de enlace y arp broadcast enable permite las consultas ARP por difusión."],
"STP":[
"rapid-pvst calcula un árbol sin bucles por VLAN. root primary ajusta la prioridad para favorecer a este switch como raíz de la VLAN 10.",
"rstp permite recalcular rápidamente el árbol tras un cambio de enlace. root primary da al equipo prioridad para convertirse en raíz."],
"EtherChannel":[
"interface range selecciona ambos puertos. channel-group los agrupa e inicia la negociación LACP. La configuración troncal se aplica al enlace lógico Port-channel.",
"Eth-Trunk crea el enlace lógico y mode lacp activa la negociación. El troncal permite la VLAN 10. eth-trunk 1 incorpora el puerto físico al grupo. Repite este paso para cada miembro."],
"DHCP":[
"excluded-address reserva direcciones que no se entregarán. pool crea el conjunto y network define la subred. Los clientes reciben también la puerta de enlace y el servidor DNS.",
"dhcp enable activa el servicio. El pool define subred, puerta de enlace, DNS y direcciones excluidas. dhcp select global permite que la interfaz use los conjuntos globales."],
"Gateway redundante":[
"standby selecciona HSRP v2 y asigna al grupo 1 una IP virtual compartida. Una prioridad mayor favorece al router y preempt le permite recuperar el rol activo al volver.",
"vrid identifica al grupo VRRP. virtual-ip establece la puerta de enlace compartida y priority influye en qué router asume el rol principal. Se prefiere el valor mayor."],
"Seguridad de puerto":[
"El puerto se configura en modo acceso. port-security activa el control, maximum limita el aprendizaje a dos MAC y sticky incorpora las MAC aprendidas a la configuración activa.",
"port-security enable activa el control en el puerto. max-mac-num fija el límite en dos y sticky registra las MAC aprendidas como direcciones seguras."],
"DHCP snooping":[
"Se activa la inspección global y luego en la VLAN 10. trust identifica el enlace por el que pueden llegar respuestas del servidor DHCP autorizado.",
"Se activa DHCP y su inspección en el equipo y en la VLAN 10. trusted permite las respuestas del servidor DHCP por el enlace seleccionado."],
"Ruta por defecto":[
"El destino y la máscara en cero coinciden con cualquier IPv4. Si no hay una ruta más específica, el router envía el tráfico al siguiente salto indicado.",
"El prefijo de longitud cero abarca todas las IPv4. El router usa el vecino indicado cuando no encuentra una ruta más específica."],
"OSPF":[
"router-id identifica al router dentro del proceso OSPF. network selecciona las interfaces del área 0. passive-interface permite anunciar la LAN sin formar vecinos por ese puerto.",
"ospf crea el proceso con su identificador de router. silent-interface evita formar vecinos en la LAN. area y network incorporan las interfaces coincidentes al área troncal."],
"ACL extendida":[
"La lista evalúa las reglas en orden. deny bloquea TCP desde la subred al puerto 23 y permit deja pasar el resto del tráfico IP. in aplica el filtro a los paquetes que entran al puerto.",
"acl abre la lista avanzada. La regla descarta TCP desde la subred indicada hacia el puerto 23. traffic-filter inbound aplica la lista al tráfico que entra por la interfaz."],
"NAT con sobrecarga":[
"La lista 1 identifica los orígenes internos. inside y outside marcan los lados de la traducción. overload permite compartir la IP de salida distinguiendo conexiones por sus puertos.",
"La ACL 2000 identifica la subred interna. nat outbound aplica la traducción al salir por el puerto y usa su IP para compartirla entre clientes."],
"NTP y syslog":[
"ntp server indica de dónde sincronizar la hora. logging host define el destino de los registros. Aquí el mismo equipo presta ambos servicios.",
"ntp-service selecciona el servidor horario. info-center loghost indica adónde enviar los eventos para consultarlos de forma centralizada."],
"Web":[
"apt update actualiza el catálogo y apt install instala Apache. echo envía el saludo a tee, que reemplaza el contenido de la página. enable --now inicia Apache y lo habilita al arrancar.",
"Asigna una IP fija al servidor y activa HTTP. Edita la página inicial y abre la IP desde otro equipo para comprobar que el servidor entrega el contenido."],
"Correo":[
"Postfix envía correo y Dovecot permite leerlo por IMAP. postconf y la configuración de Dovecot deben apuntar al mismo Maildir. Tras reiniciar los servicios, adduser crea la cuenta y mail envía la prueba. Las líneas con # son indicaciones y no se califican.",
"Activa SMTP para enviar y POP3 para recibir. Define el dominio y crea los buzones. Configura las cuentas en los equipos y envía un mensaje de prueba."]
};
function guia(titulo,marca){
  const i = {"Huawei VRP":1,"Huawei":1,"Packet Tracer":1,"HPE / H3C Comware":1,"MikroTik RouterOS 7":2,"Juniper Junos":3}[marca] || 0;
  return guias[titulo][i];
}
