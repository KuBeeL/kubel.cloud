function hexcolor(code, text) {
    return "[[b;" + code + ";]" + text + "]";
}
function white(text) {
    return hexcolor("#ffffff", text);
}
function yellow(text) {
    return hexcolor("#f8f808", text);
}
function darkRed(text) {
    return hexcolor("#c22626", text);
}
function green(text) {
    return hexcolor("#44D544", text);
}
function blue(text) {
    return hexcolor("#041fa7", text);
}
function cyan(text) {
    return hexcolor("#00ffe8", text);
}
function red(text) {
    return hexcolor("#ff0000", text);
}
function pink(text) {
    return hexcolor("#d56bd6", text);
}

function ping(ip, callback) {
    var img = new Image();
    var inUse = true;

    img.onload = function () {
        if (inUse) {
            inUse = false;
            var duration = new Date().getTime() - start;
            callback('responded', duration);
        }
    };
    img.onerror = function (e) {
        if (inUse) {
            inUse = false;
            var duration = new Date().getTime() - start;
            callback('responded', duration);
        }
    };

    // Déclencher un timeout si aucune réponse
    setTimeout(function () {
        if (inUse) {
            inUse = false;
            callback('timeout');
        }
    }, 1500); // timeout après 1.5s

    // Essayer de charger une ressource pour tester la latence
    img.src = "http://" + ip + "/favicon.ico?" + Math.random(); // Ajout d’un cache-buster
}


var e = red("root") + yellow("@") + cyan("kubel.cloud");
var terminalPath = '~';
var App = {
    echo: function (text) {
        if (text.includes("AAAA")) {
            this.error("Segmentation fault!")
            this.error("flag{W0t_U_D0ing_H€R€?}");
        } else {
            this.echo(text);
        }

        if (ga != undefined) ga('send', 'event', 'echo', 'text', text);
    },
    help: function () {
        showHelp(this);

        if (ga != undefined) ga('send', 'event', 'help');
    },
    projects: function () {
        this.echo(cyan("https://botmarket.ovh"));
        if (ga != undefined) ga('send', 'event', 'projects');
    },

    ls: function () {
        this.echo(blue('js'));
        this.echo(red('CLASSIFIED.tar.gz'));
        this.echo('favicon.ico');
        this.echo('index.html');
        this.echo('passwords.txt');
        this.echo('theSecretToLife.txt');
        if (ga != undefined) ga('send', 'event', 'ls');
    },
    cd: function (path) {
        if (!path || path === '~') {
            terminalPath = '~';
        } else if (path === '/var/www') {
            terminalPath = path;
        } else {
            this.error("cd: " + path + ": No such directory");
        }
    },
    whoami: function () {
        this.echo("root");

        if (ga != undefined) ga('send', 'event', 'whoami');
    },
    su: function (user) {
        this.echo("Not today, " + user)
        if (ga != undefined) ga('send', 'event', 'su');
    },
    sudo: function (x) {
        this.error("Segmentation fault!")
        if (ga != undefined) ga('send', 'event', 'sudo');
    },
    cat: function (x) {
        this.error("cat: " + x + ": Permission denied");
        if (ga != undefined) ga('send', 'event', 'cat');
    },
    www: function () {
        this.echo("This page built with <a href='http://terminal.jcubic.pl/' target='_blank'>jQuery Terminal Emulator</a> plugin, and forked from <a href='https://github.com/huntergregal/huntergregal' target='_blank'>Hunter Gregal's website<a/>.", {
            raw: true
        });
        if (ga != undefined) ga('send', 'event', 'www');
    },
    id: function () {
        this.echo("uid=0(root) gid=0(root) groups=0(root)");
        if (ga != undefined) ga('send', 'event', 'id', 'id');
    },
    shutdown: function () {
        this.error('SYSTEM HALT!');
        setTimeout(function () {
            window.location.reload();
        }, 2500);
        if (ga != undefined) ga('send', 'event', 'shutdown');
    },
    env: function () {
        this.echo(green("NAME=KuBeL\nTITLE=Systems&NetworkEngineeringStudent\nGITHUB=https://github.com/kubeel\nDISCORD=kubel\nMAIL=contact@kubel.cloud\n_=/usr/bin/env"));
        if (ga != undefined) ga('send', 'event', 'env');
    },
    github: function () {
        this.echo("Loading my github...");
        setTimeout(function () {
            document.location.href = 'https://github.com/kubeel';
        }, 1000);
        if (ga != undefined) ga('send', 'event', 'env');
    },
    ping: function (ip) {
        if (!ip) {
            this.echo(red("Usage: ping <IP or domain>"));
            return;
        }

        this.echo("Pinging " + yellow(ip) + " ...");

        ping(ip, (status, time) => {
            if (status === 'timeout') {
                this.error("Request to " + ip + " timed out.");
            } else {
                this.echo(green("Reply from " + ip + ": time=" + time + "ms"));
            }

            if (typeof ga !== 'undefined') {
                ga('send', 'event', 'ping', 'result', status);
            }
        });
    },
    nmap: function (target) {
        if (!target) {
            this.echo(red("Usage: nmap <IP or domain>"));
            return;
        }

        const self = this;

        this.echo("Starting Nmap 7.94 ( https://nmap.org ) at " + new Date().toString());
        this.echo("Nmap scan report for " + cyan(target));
        this.echo("Host is up (fake latency).");

        const fakePorts = [
            { port: 22, service: 'ssh' },
            { port: 80, service: 'http' },
            { port: 443, service: 'https' },
            { port: 3306, service: 'mysql' },
            { port: 8080, service: 'http-alt' },
        ];

        let totalTime = 0;

        fakePorts.forEach((p) => {
            const delay = Math.floor(Math.random() * 900) + 600;
            totalTime += delay;

            setTimeout(() => {
                self.echo(p.port + "/tcp  open  " + green(p.service));
            }, totalTime);
        });

        setTimeout(() => {
            self.echo("\nNmap done: 1 IP address (1 host up) scanned in " + (totalTime / 1000).toFixed(2) + " seconds");
        }, totalTime + 300);

        if (typeof ga !== 'undefined') {
            ga('send', 'event', 'nmap', 'scan', target);
        }
    },
    who: function () {
        const self = this;

        const now = new Date();
        const yyyy = now.getFullYear();
        const mm = String(now.getMonth() + 1).padStart(2, '0');
        const dd = String(now.getDate()).padStart(2, '0');
        const currentHour = now.getHours();
        const currentMinute = now.getMinutes();

        function randomPastTime() {
            const totalNowMinutes = currentHour * 60 + currentMinute;
            const randomMinutes = Math.floor(Math.random() * totalNowMinutes);
            const hour = Math.floor(randomMinutes / 60);
            const minute = randomMinutes % 60;
            return `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`;
        }

        // Heure exacte du chargement pour root
        const rootLoad = window.pageLoadTime || now;
        const rootHour = String(rootLoad.getHours()).padStart(2, '0');
        const rootMinute = String(rootLoad.getMinutes()).padStart(2, '0');
        const rootTime = `${rootHour}:${rootMinute}`;

        const users = [
            {
                user: "root",
                tty: "pts/0",
                time: rootTime,
                host: "localhost"
            },
            {
                user: "kubel",
                tty: "tty1",
                time: randomPastTime(),
                host: ":0"
            },
            {
                user: "elliot",
                tty: "pts/1",
                time: randomPastTime(),
                host: "192.251.68.254"
            }
        ];

        users.forEach(u => {
            const date = `${yyyy}-${mm}-${dd} ${u.time}`;
            self.echo(
                yellow(u.user.padEnd(12)) +
                u.tty.padEnd(8) +
                date.padEnd(20) +
                "(" + cyan(u.host) + ")"
            );
        });

        if (typeof ga !== 'undefined') {
            ga('send', 'event', 'who', 'list');
        }
    },
    uptime: function () {
        var seconds = Math.floor((Date.now() - window.pageLoadTime) / 1000);
        var h = Math.floor(seconds / 3600);
        var m = Math.floor((seconds % 3600) / 60);
        var s = seconds % 60;
        this.echo(`up ${h} hours, ${m} minutes, ${s} seconds`);
    },
    ps: function () {
        const now = Date.now();
        const loadTime = window.pageLoadTime || new Date(now - 10 * 60 * 1000); // fallback
        const uptimeSeconds = Math.max(1, Math.floor((now - loadTime) / 1000));

        // Génère un temps CPU aléatoire dans l'uptime écoulé
        function generateCpuTime(maxSeconds) {
            const cpuSeconds = Math.floor(Math.random() * maxSeconds);
            const minutes = Math.floor(cpuSeconds / 60);
            const seconds = cpuSeconds % 60;
            return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
        }

        const processes = [
            { pid: 1, user: "root", tty: "pts/0", command: "/sbin/init" },
            { pid: 234, user: "kubel", tty: "tty1", command: "bash" },
            { pid: 567, user: "kubel", tty: "tty1", command: "vim kubel.cloud.conf" },
            { pid: 890, user: "root", tty: "pts/0", command: "sshd" },
            { pid: 2001, user: "elliot", tty: "pts/1", command: "sshd" },
            { pid: 2002, user: "elliot", tty: "pts/1", command: "bash" },
            { pid: 2020, user: "elliot", tty: "pts/1", command: "top" },
            { pid: 2100, user: "kubel", tty: "tty1", command: "python script.py" },
            { pid: 2150, user: "elliot", tty: "pts/1", command: "vim passwords.txt" }
        ];

        this.echo('  PID TTY          TIME CMD');
        processes.forEach(proc => {
            const timeStr = generateCpuTime(uptimeSeconds);
            this.echo(
                `${proc.pid.toString().padStart(5, ' ')} ${proc.tty.padEnd(12, ' ')} ${timeStr} ${proc.command}`
            );
        });
    },
    nslookup: function (input) {
        const self = this;

        if (!input) {
            this.echo(red("Usage: nslookup <hostname or IP>"));
            return;
        }

        // Détecter si l’input est une IP (IPv4 simple)
        const ipPattern = /^(\d{1,3}\.){3}\d{1,3}$/;
        const isIP = ipPattern.test(input);

        const dnsServer = "dns.google";
        const dnsIp = "8.8.8.8";

        // Affichage style Debian
        this.echo("Server:         " + dnsServer);
        this.echo("Address:        " + dnsIp + "#53");
        this.echo("");  // ligne vide

        if (!isIP) {
            // Forward lookup (nom → IP)
            const url = "https://dns.google/resolve?name=" + encodeURIComponent(input) + "&type=A";
            fetch(url)
                .then(r => r.json())
                .then(json => {
                    if (!json || json.Status !== 0 || !json.Answer) {
                        self.echo("** server can't find " + input + ": NXDOMAIN");
                        return;
                    }
                    self.echo("Non-authoritative answer:");
                    self.echo("Name:   " + input);
                    json.Answer.forEach(ans => {
                        if (ans.type === 1) {
                            self.echo("Address: " + ans.data);
                        }
                    });
                })
                .catch(err => {
                    self.error("Error: DNS lookup failed for " + input);
                    console.error("nslookup error:", err);
                });
        } else {
            // Reverse lookup (IP → nom) → on fait une requête PTR
            const reversed = input.split('.').reverse().join('.') + ".in-addr.arpa";
            const url = "https://dns.google/resolve?name=" + encodeURIComponent(reversed) + "&type=PTR";
            fetch(url)
                .then(r => r.json())
                .then(json => {
                    if (!json || json.Status !== 0 || !json.Answer) {
                        self.echo("** server can't find " + input + ": NXDOMAIN");
                        return;
                    }
                    self.echo("Non-authoritative answer:");
                    // Afficher la ligne type “IP.in-addr.arpa    name = domaine.”
                    json.Answer.forEach(ans => {
                        if (ans.type === 12) {  // 12 = PTR
                            self.echo(reversed + "    name = " + ans.data);
                        }
                    });
                })
                .catch(err => {
                    self.error("Error: Reverse lookup failed for " + input);
                    console.error("nslookup reverse error:", err);
                });
        }
    },

}

window.mobileAndTabletcheck = function () {
    var check = false;
    (function (a) {
        if (/(android|bb\d+|meego).+mobile|avantgo|bada\/|blackberry|blazer|compal|elaine|fennec|hiptop|iemobile|ip(hone|od)|iris|kindle|lge |maemo|midp|mmp|mobile.+firefox|netfront|opera m(ob|in)i|palm( os)?|phone|p(ixi|re)\/|plucker|pocket|psp|series(4|6)0|symbian|treo|up\.(browser|link)|vodafone|wap|windows ce|xda|xiino|android|ipad|playbook|silk/i.test(a) || /1207|6310|6590|3gso|4thp|50[1-6]i|770s|802s|a wa|abac|ac(er|oo|s\-)|ai(ko|rn)|al(av|ca|co)|amoi|an(ex|ny|yw)|aptu|ar(ch|go)|as(te|us)|attw|au(di|\-m|r |s )|avan|be(ck|ll|nq)|bi(lb|rd)|bl(ac|az)|br(e|v)w|bumb|bw\-(n|u)|c55\/|capi|ccwa|cdm\-|cell|chtm|cldc|cmd\-|co(mp|nd)|craw|da(it|ll|ng)|dbte|dc\-s|devi|dica|dmob|do(c|p)o|ds(12|\-d)|el(49|ai)|em(l2|ul)|er(ic|k0)|esl8|ez([4-7]0|os|wa|ze)|fetc|fly(\-|_)|g1 u|g560|gene|gf\-5|g\-mo|go(\.w|od)|gr(ad|un)|haie|hcit|hd\-(m|p|t)|hei\-|hi(pt|ta)|hp( i|ip)|hs\-c|ht(c(\-| |_|a|g|p|s|t)|tp)|hu(aw|tc)|i\-(20|go|ma)|i230|iac( |\-|\/)|ibro|idea|ig01|ikom|im1k|inno|ipaq|iris|ja(t|v)a|jbro|jemu|jigs|kddi|keji|kgt( |\/)|klon|kpt |kwc\-|kyo(c|k)|le(no|xi)|lg( g|\/(k|l|u)|50|54|\-[a-w])|libw|lynx|m1\-w|m3ga|m50\/|ma(te|ui|xo)|mc(01|21|ca)|m\-cr|me(rc|ri)|mi(o8|oa|ts)|mmef|mo(01|02|bi|de|do|t(\-| |o|v)|zz)|mt(50|p1|v )|mwbp|mywa|n10[0-2]|n20[2-3]|n30(0|2)|n50(0|2|5)|n7(0(0|1)|10)|ne((c|m)\-|on|tf|wf|wg|wt)|nok(6|i)|nzph|o2im|op(ti|wv)|oran|owg1|p800|pan(a|d|t)|pdxg|pg(13|\-([1-8]|c))|phil|pire|pl(ay|uc)|pn\-2|po(ck|rt|se)|prox|psio|pt\-g|qa\-a|qc(07|12|21|32|60|\-[2-7]|i\-)|qtek|r380|r600|raks|rim9|ro(ve|zo)|s55\/|sa(ge|ma|mm|ms|ny|va)|sc(01|h\-|oo|p\-)|sdk\/|se(c(\-|0|1)|47|mc|nd|ri)|sgh\-|shar|sie(\-|m)|sk\-0|sl(45|id)|sm(al|ar|b3|it|t5)|so(ft|ny)|sp(01|h\-|v\-|v )|sy(01|mb)|t2(18|50)|t6(00|10|18)|ta(gt|lk)|tcl\-|tdg\-|tel(i|m)|tim\-|t\-mo|to(pl|sh)|ts(70|m\-|m3|m5)|tx\-9|up(\.b|g1|si)|utst|v400|v750|veri|vi(rg|te)|vk(40|5[0-3]|\-v)|vm40|voda|vulc|vx(52|53|60|61|70|80|81|83|85|98)|w3c(\-| )|webc|whit|wi(g |nc|nw)|wmlb|wonu|x700|yas\-|your|zeto|zte\-/i.test(a.substr(0, 4))) check = true
    })(navigator.userAgent || navigator.vendor || window.opera);
    return check;
}

jQuery(document).ready(function ($) {

    window.pageLoadTime = new Date();

    var term = $('body').terminal(App, {
        greetings: yellow("~MOTD~\n") +
            green("     *****                                 ***** **                  ***** *      \n" +
                "  ******                                ******  ***               ******  *       \n" +
                " **   *  *    **                       **   *  * **              **   *  *        \n" +
                "*    *  *   **** *                    *    *  *  **             *    *  *         \n" +
                "    *  *     ****       **   ****         *  *   *                  *  *          \n" +
                "   ** **    * **         **    ***  *    ** **  *        ***       ** **          \n" +
                "   ** **   *             **     ****     ** ** *        * ***      ** **          \n" +
                "   ** *****              **      **      ** ***        *   ***     ** **          \n" +
                "   ** ** ***             **      **      ** ** ***    **    ***    ** **          \n" +
                "   ** **   ***           **      **      ** **   ***  ********     ** **          \n" +
                "   *  **    ***          **      **      *  **     ** *******      *  **          \n" +
                "      *       ***        **      **         *      ** **              *           \n" +
                "  ****         ***        ******* **    ****     ***  ****    *   ****           *\n" +
                " *  *****        ***  *    *****   **  *  ********     *******   *  ************* \n" +
                "*    ***           ***                *     ****        *****   *     *********   \n" +
                "*                                     *                         *                 \n" +
                " **                                    **                        **               \n") +
            yellow("Welcome to KuBeL's personal website!\n\n" +
                "Quick Commands\n" +
                "\techo          env          help\n" +
                "\tid           ls           whoami\n\n"),
        prompt: function (p) {
            p(e + " " + yellow(terminalPath + " ") + pink("# "));
        },
        onBlur: function () {
            // prevent loosing focus
            return false;
        },

        tabcompletion: true,
    });

    var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    term.disable();

    function typeStartupCommand(command, callback) {
        var typedLength = 0;

        function typeNextCharacter() {
            if (typedLength < command.length) {
                typedLength += 1;
                term.set_command(command.slice(0, typedLength));
                window.setTimeout(typeNextCharacter, reducedMotion ? 0 : 55 + Math.random() * 65);
                return;
            }

            window.setTimeout(function () {
                term.exec(command);
                term.set_command('');
                callback();
            }, reducedMotion ? 0 : 180);
        }

        typeNextCharacter();
    }

    function startSiteWelcome() {
        window.setTimeout(function () {
            typeStartupCommand('cd /var/www', function () {
                window.setTimeout(function () {
                    typeStartupCommand('env', function () {
                        term.enable();
                        term.focus();
                    });
                }, reducedMotion ? 0 : 260);
            });
        }, reducedMotion ? 0 : 900);
    }

    var bootScreen = document.getElementById('boot-screen');
    var bootLog = document.getElementById('boot-log');
    var bootLines = [
        { text: '[    0.000000] Linux version 6.12.38+deb13-amd64 (Debian 6.12.38-1)', status: false },
        { text: '[    0.184221] Kernel command line: BOOT_IMAGE=/boot/vmlinuz root=/dev/sda1 ro quiet', status: false },
        { text: '[    0.291503] x86/fpu: Supporting XSAVE feature 0x001: x87 floating point registers', status: false },
        { text: '[    0.342118] Memory: 8123456K available for general use', status: false },
        { text: '[  OK  ] Started systemd-udevd.service - Device Manager.', status: true },
        { text: '[  OK  ] Mounted sys-kernel-debug.mount - Kernel Debug File System.', status: true },
        { text: '[  OK  ] Mounted dev-hugepages.mount - Huge Pages File System.', status: true },
        { text: '[  OK  ] Reached target local-fs.target - Local File Systems.', status: true },
        { text: '[  OK  ] Started systemd-journald.service - Journal Service.', status: true },
        { text: '[  OK  ] Reached target systemd-network-pre.target - Preparation for Network.', status: true },
        { text: '[  OK  ] Started systemd-timesyncd.service - Network Time Synchronization.', status: true },
        { text: '[  OK  ] Reached target network-online.target - Network is Online.', status: true },
        { text: '[  OK  ] Started cron.service - Regular background program processing daemon.', status: true },
        { text: '[  OK  ] Started ssh.service - OpenBSD Secure Shell server.', status: true },
        { text: '[  OK  ] Started getty@tty1.service - Getty on tty1.', status: true },
        { text: '[  OK  ] Started systemd-user-sessions.service - Permit User Sessions.', status: true },
        { text: '[  OK  ] Reached target multi-user.target - Multi-User System.', status: true },
        { text: '', status: false },
        { text: 'Debian GNU/Linux 13 kubel.cloud tty1', status: false }
    ];

    function appendBootLine(line) {
        var row = document.createElement('div');
        row.className = 'boot-line';

        if (line.status) {
            var status = document.createElement('span');
            status.className = 'boot-status';
            status.textContent = '[  OK  ]';
            row.appendChild(status);
            row.appendChild(document.createTextNode(line.text.slice(8)));
        } else {
            row.textContent = line.text;
        }

        bootLog.appendChild(row);
    }

    var bootIndex = 0;
    var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function showNextBootLine() {
        if (bootIndex < bootLines.length) {
            appendBootLine(bootLines[bootIndex]);
            bootIndex += 1;
            var delay = reducedMotion ? 0 : 45 + Math.random() * 70;

            if (!reducedMotion && bootIndex % 5 === 0 && Math.random() > 0.3) {
                delay += 140 + Math.random() * 90;
            }

            window.setTimeout(showNextBootLine, delay);
            return;
        }

        window.setTimeout(function () {
            document.body.classList.remove('is-booting');
            bootScreen.remove();
            startSiteWelcome();
        }, reducedMotion ? 80 : 220);
    }

    showNextBootLine();
});

function showHelp(consoleObj) {
    consoleObj.echo("Available commands:");
    consoleObj.echo(green("\tclear") + "             #Clear the console");
    consoleObj.echo(green("\techo") + "              #Echo...");
    consoleObj.echo(green("\tenv") + "               #Display environment variables");
    consoleObj.echo(green("\tgithub") + "            #Visit my github");
    consoleObj.echo(green("\thelp") + "              #This help message");
    consoleObj.echo(green("\tid") + "                #Id...");
    consoleObj.echo(green("\tls") + "                #Ls...");
    consoleObj.echo(green("\tnmap") + "              #Fake port scanner like nmap");
    consoleObj.echo(green("\tnslookup") + "          #(Real) DNS lookup");
    consoleObj.echo(green("\tprojects") + "          #My projects");
    consoleObj.echo(green("\tping") + "              #(Kind of real) Ping an IP or domain");
    consoleObj.echo(green("\tps") +"                #List active processes");
    consoleObj.echo(green("\tshutdown") + "          #Shutdown system");
    consoleObj.echo(green("\twho") + "               #List logged-in users");
    consoleObj.echo(green("\twhoami") + "            #Whomai...");
    consoleObj.echo(green("\twww") + "               #Display information about this site");
}
