                                                                            // "." 
                                                                            // greife auf etwas zu
                                                                            // oder nutze eine Eigenschaft oder Funktion von etwas
                                                                            // "+"
                                                                            // wird genutzt zum addieren
                                                                            // um Strings miteinander ohne Leerzeichen zu verbinden. 
                                                                            // Wird ein String erkannt, so werden Zahlen, die angeklebt werden sollen zu Text umgewandelt
                                                                            // "Funktion(Werte die in Funktion reinfließen, sodass darin mit ihnen gearbeitet werden kann)"
                                                                            // Objekt.Funktion oder Objekt.leseEigenschaften
                                                                            //Also wende Funktion auf Objekt an oder lese Eigenschaften von Objekt
                                                                            // Funktion "forEach"
                                                                            //Eingangsparameter 1 = Element, 2 = Index, 3 = Liste (Array). Diese können frei beannt werden
                                                                                                                                                        //!Schleife wird immer bei Neuladen der Seite ausgeführt. 
                                                                            //!Die enthaltenen Event-Listener werden gesetzt und bleiben aktiv, sobald Seite erstmalig geladen
                                                                            //taskTitles = deine Liste
                                                                            //.forEach = gehe jedes Element einzeln durch
                                                                            //taskTitle = Eingabewert der Funktion (Parameter).Wird von "forEach" aus taskTitles befüllt. Der aktuelle einzelne Task-Titel
                                                                            //index = die Nummer dieses Tasks. Erster Task hat index 0. (2ter Eingabeparameter ist Index, kann aber anders benannt werden)
                                                                            //=> = Hier beginnt die Funktion und wird definiert. Code der später ausgeführt werden soll
                                                                            // links von => was kommt rein, rechts von => was soll damit passieren?
                                                                            //{} = Code der Funktion. Hier kommt rein, was mit jedem Task passieren soll

//########################################
//          Variablendefinition
//######################################## 

//const tasks = document.querySelectorAll(".task");
//const taskTitles = document.querySelectorAll(".task-title");                //const = speichert etwas in einer Variable. Nicht nachträglich neu beschreibbar. "let" dürfte nachträglich im Code geändert werden.
                                                                            //taskTitles  = Name der Variable. Es ist ein Objekt oder eine NodeList

                                                                            //document = deine komplette HTML-Seite
                                                                            //querySelectorALL = suche alle passenden Elemente
                                                                            //".task-title" = alle Elemente mit Klasse task-title

                                                                            //Suche alle Task-Karten auf der Seite und speichere sie als Liste unter taskTitles.
let currentTask = null; 

const modal = document.querySelector("#taskModal");                         //Suche das Eelment mit der id="taskModal". Die Variable modal enthält jetzt das komplette Modal HTML-Element
const modalTitle = document.querySelector("#modalTitle");                   //Unterschied querySelector und querySelectoAll. Ohne "All" keine Liste, sondern einzelne Elemente
const modalDate = document.querySelector("#modalDate");
const modalLocation = document.querySelector("#modalLocation");
const modalLink = document.querySelector("#modalLink");                     //Suche das Eingabefeld für den Link innerhalb des Modals.
const modalClose = document.querySelector("#modalClose");

const checkVisitContent = document.querySelector(".checkVisitContent");
const checkToDoContent = document.querySelector(".checkToDoContent");
const checkVisitNewChecklistItem = document.querySelector(".checkVisitNewChecklistItem");
const checkToDoNewChecklistItem = document.querySelector(".checkToDoNewChecklistItem");
const checkVisitDoneContent = document.querySelector(".checkVisitDoneContent");
const checkToDoDoneContent = document.querySelector(".checkToDoDoneContent");
const checkVisitDoneInner = document.querySelector(".checkVisitDoneInner");
const checkToDoDoneInner = document.querySelector(".checkToDoDoneInner");
let AnzahlCheckboxVisitDone = checkVisitDoneInner.querySelectorAll(".checkboxVisit").length;
let AnzahlCheckboxToDoDone = checkToDoDoneInner.querySelectorAll(".checkboxToDo").length;
const hideVisitButton = document.querySelector("#hideVisitButton");
const hideToDoButton = document.querySelector("#hideToDoButton");
const checkVisitScrollArea = document.querySelector(".checkVisitScrollArea");
const checkToDoScrollArea = document.querySelector(".checkToDoScrollArea");

let checklistVisitArray = [];
let checklistToDoArray = [];

let mouseDownOnModalBackground = false;


//########################################
//          Gobale Functionen
//########################################

//          TASK DATEN
//########################################

function erstelleTaskDaten(id, bucketId, order, titlePlaceholder)               //A6 Übernehme die beim Funktionsaufruf übergebenen Werte.
                                                                                    //Die Zuordnung erfolgt entsprechend der Reihenfolge der Parameter.
                                                                                    //Beim ersten Aufruf bedeutet das:
                                                                                    //id               = "task-life-1"
                                                                                    //bucketId         = "bucket-life"
                                                                                    //order            = 0
                                                                                    //titlePlaceholder = "Halte deine Träume fest"
{
    return {                                                                    //A7 Erzeuge bei jedem Funktionsaufruf ein neues, eigenständiges Datenobjekt.
                                                                                    //Ein Teil der Eigenschaften erhält die zuvor übergebenen Werte.
                                                                                    //Die übrigen Eigenschaften erhalten festgelegte Standardwerte.
        title: "",                                                                  //Noch keine Nutzereingabe vorhanden.
        titlePlaceholder: titlePlaceholder,                                         //Übernehme den übergebenen Platzhaltertext.
        id: id,                                                                     //Eindeutige Identifikation des Tasks.
        bucketId: bucketId,                                                         //Zugehörigkeit zum jeweiligen Bucket.
        order: order,                                                               //Sortierposition innerhalb des Buckets.
        status: "active",                                                           //Standardstatus eines neuen Tasks.
        date: "",                                                                   //Noch kein Datum hinterlegt.
        location: "",                                                               //Noch kein Ort hinterlegt.
        link: "",                                                                   //Noch kein Link hinterlegt.
        checkVisit: [],                                                             //Erzeuge ein leeres Array für die Visit-Checkliste.
        checkToDo: []                                                               //Erzeuge ein leeres Array für die ToDo-Checkliste.
    };                                                                          //Gib das vollständig erzeugte Datenobjekt an die aufrufende Stelle zurück.
                                                                                //Gedanklich wird der Funktionsaufruf durch seinen Rückgabewert ersetzt.
                                                                                //Vergleich: addiere(2, 3) ergibt bei entsprechender Funktion den Wert 5.
                                                                                //In unserem Fall ist der Rückgabewert ein vollständiges Datenobjekt.
                                                                                //Rücksprung zu A5 bzw. zum jeweiligen Funktionsaufruf im Array.
}                  

function speichereAppData()                                                     //S1 Speichere sämtliche Anwendungsdaten im Local Storage.
{
    const appDataAlsString = JSON.stringify(appData);                               //Wandle das vollständige JavaScript-Datenobjekt appData
                                                                                    //einschließlich aller darin enthaltenen Arrays und
                                                                                    //Datenobjekte in eine Zeichenkette (String) um.
                                                                                    //Der Local Storage kann ausschließlich Zeichenketten speichern.

    localStorage.setItem("lymData", appDataAlsString);                              //Speichere die erzeugte Zeichenkette unter dem Schlüssel "lymData".
                                                                                    //Existiert der Schlüssel noch nicht, wird er neu angelegt.
                                                                                    //Existiert er bereits, wird sein bisheriger Inhalt überschrieben.
}

function findeTaskArrayObjekt(taskDOM)
{
    const taskId = taskDOM.dataset.taskId;                                  //Lese die eindeutige ID des übergebenen Tasks aus dem HTML aus.
                                                                                //Beispiel: data-task-id="task-life-2" ==> taskId = "task-life-2"

    const gefundenesTaskArrayObjekt = appData.tasks.find(                       //Durchsuche das in appData enthaltene Task-Array nach dem passenden Datenobjekt.
        function(aktuellesTaskArrayObjekt)                                      //Bei jedem Durchlauf wird automatisch das nächste Datenobjekt
                                                                                //aus dem taskArray an aktuellesTaskArrayObjekt übergeben.
                                                                                //Also zunächst taskArray[0], dann taskArray[1], usw.
        {
            return aktuellesTaskArrayObjekt.id === taskId;                  //Vergleiche die ID des aktuellen Datenobjekts mit der gesuchten ID.
                                                                                //return gibt entweder true oder false an .find() zurück.
        }
);                                                                          //Bei false wird weitergesucht, bei true wird die Suche beendet.
                                                                                //.find() gibt das vollständige gefundene Datenobjekt zurück.
                                                                                //Wird kein Objekt gefunden, gibt .find() undefined zurück.

                                                                            //!!!!WICHTIG: Es wird keine Kopie des Datenobjekts erzeugt.
                                                                                //Es wird eine Referenz auf das gefundene Datenobjekt gespeichert.
                                                                                //Beispiel: Wird das zweite Objekt gefunden, entspricht das
                                                                                //sinngemäß: const gefundenesTaskArrayObjekt = taskArray[1];
                                                                                //Beide verweisen auf dasselbe Objekt im Arbeitsspeicher.
                                                                                //Daher gilt: gefundenesTaskArrayObjekt === taskArray[1]
                                                                                //Änderungen an den Eigenschaften des gefundenen Objekts
                                                                                //wirken sich somit unmittelbar auf das Objekt im Array aus.

    return gefundenesTaskArrayObjekt;                                       //Gib die Referenz auf das gefundene Datenobjekt an die
                                                                                //aufrufende Funktion zurück.
                                                                                //Dort kann unmittelbar auf die Eigenschaften des ursprünglichen
                                                                                //Datenobjekts im taskArray zugegriffen und dieses verändert werden.
}

function bereinigeLeerenTitel(titelDOM)
{
    if (titelDOM.textContent.trim() === "")                                 //Prüfe, ob nach Entfernung der Leerzeichen noch Text vorhanden ist.
    {
        titelDOM.textContent = "";                                          //Entferne sämtliche Inhalte einschließlich eventuell vorhandener <br>.
    }                                                                       //Das Element ist jetzt tatsächlich leer und der CSS-Placeholder erscheint.
}

function erstelleUndPlatziereTask(taskArrayInhalt)                          //3. Der Parameter taskArrayInhalt erhält durch forEach() automatisch das jeweils aktuelle Datenobjekt.
{
    const neuerTaskDOM = erstelleTask(taskArrayInhalt);                     //4. JavaScript springt zur Funktion erstelleTask().
                                                                            //14. neuerTaskDOM wird aus "erstelleTask()" zurückgegeben und in "neuerTaskDOM gespeichert"                                                                               
    fuegeTaskInBucketEin(neuerTaskDOM, taskArrayInhalt.bucketId);           //15. Übergabe befülltes TaskDOM und gespeicherte Bucked-ID im aktuellen Array 
                                                                                            
    countdownZaehler(neuerTaskDOM);                                         //21. Wir verwenden deine bereits bestehende Funktion zur Berechnung der verbleibenden Tage.
}   

function erstelleTask(taskArrayInhalt)                                      //5. Der Parameter taskArrayInhalt erhält durch forEach() automatisch das erste Datenobjekt | erstelleTask(taskArray[0]);
                                                                               //Diese Funktion soll ein vollständiges Datenobjekt entgegennehmen, daraus eine Task-Karte erzeugen und das fertige HTML-Element zurückgeben.
{
    const taskTemplate = document.querySelector("#taskTemplate");           //6. HTML-Volage auswählen | taskTemplate verweist anschließend auf das vollständige Template-Element.
    const taskKopie = taskTemplate.content.cloneNode(true);                 //7. .content greift auf den Inhalt zwischen den Template-Tags zu.
                                                                                //.cloneNode(true) erstellt eine vollständige Kopie dieses Inhalts einschließlich aller untergeordneten HTML-Elemente.
                                                                                //Die Kopie befindet sich noch nicht auf der sichtbaren Webseite.
    const neuerTaskDOM = taskKopie.querySelector(".task");                  //8. Innerhalb unserer Kopie suchen wir das Element mit der Klasse task.
                                                                                //Unter neuerTask haben wir nun Zugriff auf die eigentliche Task-Karte einschließlich all ihrer untergeordneten Elemente.

    neuerTaskDOM.dataset.taskId = taskArrayInhalt.id;                       //9. Wir lesen die ID aus dem übergebenen Datenobjekt und schreiben sie in das HTML-Element.
                                                                                //Attribut existiert nicht → wird erzeugt.
                                                                                //Attribut existiert bereits → dessen Wert wird überschrieben.
                                                                                //Das ist eine wichtige Eigenschaft von dataset: Du kannst damit nicht nur vorhandene HTML-Datenattribute auslesen und verändern, sondern auch neue Datenattribute erzeugen.
                                                                                //Genau deshalb benötigen wir data-task-id nicht innerhalb der ursprünglichen Vorlage.
                                                                                // Die Task-ID wird bewusst nur bei der Erstellung vergeben.
                                                                                // Sie definiert die Identität des Tasks und bleibt bei
                                                                                // späteren Änderungen der Task-Inhalte unverändert.
                                                                            //Jetzt existiert bereits eine neue HTML-Karte, allerdings noch außerhalb der sichtbaren Webseite.
    uebertrageDatenInTask(neuerTaskDOM, taskArrayInhalt);                   //10. Die Funktion uebertrageDatenInTask() übernimmt die Befüllung der neuen Karte.
                                                                                //Anschließend kehrt JavaScript zur Funktion erstelleTask() zurück.
    return neuerTaskDOM;                                                    //13. Die fertig befüllte HTML-Karte wird an die Stelle zurückgegeben, von der aus wir erstelleTask() aufgerufen haben.
}

function uebertrageDatenInTask(neuerTaskDOM, taskArrayInhalt)               //11. Jetzt existiert bereits eine neue HTML-Karte, allerdings noch außerhalb der sichtbaren Webseite.
{                                                                               //leere Kopie des DOM-Tasks und das Array-Datenobjekt mit den zu übertragenden Elementen
                                                                            //12. JavaScript überträgt nun die Daten in das kopierte HTML-Element.
    neuerTaskDOM.querySelector(".task-title").innerText = taskArrayInhalt.title;
    neuerTaskDOM.querySelector(".task-title").dataset.placeholder = taskArrayInhalt.titlePlaceholder;
    neuerTaskDOM.querySelector(".date span").innerText = formatiereDatumFuerAnzeige(taskArrayInhalt.date);  // 13. Funktionsspung in formatiereDatum....
    neuerTaskDOM.querySelector(".location span").innerText = taskArrayInhalt.location;
}


function fuegeTaskInBucketEin(neuerTaskDOM, bucketId)                                   //16. neuerTaskDOM – Welche HTML-Karte soll eingefügt werden? 
                                                                                            // bucketId – In welchen Bucket soll sie eingefügt werden?
{
    const bucketDOM = document.querySelector('[data-bucket-id="' + bucketId + '"]');    //17. Passenden Bucket suchen (= CSS gleich === JAVA SC| Wir können auch gezielt nach HTML-Attributen und deren Werten suchen:
                                                                                            // Durch die Verwendung von + setzen wir den Suchtext dynamisch zusammen.
                                                                                            // Ergebnis:     [data-bucket-id="bucket-life"]
    const taskSectionDOM = bucketDOM.querySelector(".task-section");                    //18. Wir suchen jetzt nicht mehr im gesamten Dokument, sondern ausschließlich innerhalb des zuvor gefundenen Buckets.
                                                                                            //JavaScript sucht innerhalb des gefundenen Buckets das Element mit der Klasse task-section.
    neuerTaskDOM.classList.add(bucketDOM.dataset.taskClass);                            //19. Liest die im Ziel-Bucket unter data-task-class hinterlegte CSS-Klasse aus und FÜGT sie dem neuen Task HINZU
                                                                                            // Dadurch übernimmt der Task die Farbgebung seines Buckets, ohne dass zwischen den Buckets unterschieden werden muss.
    taskSectionDOM.append(neuerTaskDOM);                                                //20. Die neue Karte wird als letztes Kindelement in die Task-Section eingefügt.
                                                                                            //Über append() wird unsere neue Task-Karte als letztes Kindelement dort eingefügt.
}

function formatiereDatumFuerAnzeige(datum)
{
    if (datum === "")
    {
        return "";
    }

    const teile = datum.split("-");                                     //Wende "split" auf datum an. Split sucht jedes "-" und trennt string an den Stellen auf
                                                                        //Das Ergebnis ist ein Array, das drei Strings enthält ["2026", "07", "25"]
    const jahr = teile [0];
    const monat = teile [1];
    const tag = teile [2];

    return tag + "." + monat + "." + jahr;
}

function formatiereDatumFuerInternenSpeicher(datumIntern)
{
    if (datumIntern === "")
    {
        return "";
    }

    const teile = datumIntern.split(".");

    const tag = teile[0];
    const monat = teile [1];
    const jahr = teile [2];

    return jahr + "-" + monat + "-" + tag;
}

//##############
//INITIALISIEREN
//##############

//====
//TASK
//====

//Der Quellcode beschreibt den Ablauf und bleibt während der Ausführung unverändert.
//Die im Arbeitsspeicher hinterlegten Daten können sich während der Nutzung verändern.
//Events lösen die jeweils dafür registrierten Funktionen aus.
//Diese können bestehende Daten verändern oder neue Daten erzeugen.
//Beim Neuladen der Seite wird der Arbeitsspeicher der Anwendung neu aufgebaut.
//Dauerhaft benötigte Daten müssen deshalb separat gespeichert werden.


//##### A5 bis A8 – Erstellung der Standard-Tasks #####

function erstelleStandardTasks()                                                            //A5. Beginne mit der Erstellung der Standard-Tasks.
{
    return [                                                                                    //Erzeuge ein neues Array.
                                                                                                //Die nachfolgenden Informationen sind von mir als Entwickler
                                                                                                //fest vorgegebene Ausgangsdaten der Anwendung.
                                                                                                //Um die einzelnen Arraypositionen zu befüllen, müssen zunächst
                                                                                                //die nachfolgenden Funktionsaufrufe ausgeführt werden.
                                                                                                //Der jeweilige Rückgabewert wird als Arrayelement aufgenommen.
    erstelleTaskDaten("task-life-1", "bucket-life", 0, "Halte deine Träume fest"),              //Rufe die Funktion erstelleTaskDaten() auf.
                                                                                                //Übergabeparameter in folgender Reihenfolge:
                                                                                                //Task-ID, Bucket-ID, Sortierposition, Titel-Placeholder.
                                                                                                //Sprung zu A6.
                                                                                                //Nach Rückkehr aus A7 wird das zurückgegebene Datenobjekt
                                                                                                //an der ersten Arrayposition aufgenommen (taskArray[0]).
                                                                                                //Anschließend wird der nächste Funktionsaufruf ausgeführt.
    erstelleTaskDaten("task-life-2", "bucket-life", 1, "Mehr Zeit für Wichtiges"),
    erstelleTaskDaten("task-life-3", "bucket-life", 2, "Ein Ort von dem du träumst"),
    erstelleTaskDaten("task-life-4", "bucket-life", 3, "Etwas Neues lernen"),
    erstelleTaskDaten("task-life-5", "bucket-life", 4, "Bewusst leben"),

    erstelleTaskDaten("task-year-1", "bucket-year", 0, "Jahresurlaub"),
    erstelleTaskDaten("task-year-2", "bucket-year", 1, "Jahresurlaub"),
    erstelleTaskDaten("task-year-3", "bucket-year", 2, "Jahresurlaub"),
    erstelleTaskDaten("task-year-4", "bucket-year", 3, "Jahresurlaub"),
    erstelleTaskDaten("task-year-5", "bucket-year", 4, "Jahresurlaub"),

    erstelleTaskDaten("task-soon-1", "bucket-soon", 0, "Weinfest"),
    erstelleTaskDaten("task-soon-2", "bucket-soon", 1, "Weinfest"),
    erstelleTaskDaten("task-soon-3", "bucket-soon", 2, "Weinfest"),
    erstelleTaskDaten("task-soon-4", "bucket-soon", 3, "Weinfest"),
    erstelleTaskDaten("task-soon-5", "bucket-soon", 4, "Weinfest"),

    erstelleTaskDaten("task-kids-1", "bucket-kids", 0, "Freizeitpark"),
    erstelleTaskDaten("task-kids-2", "bucket-kids", 1, "Freizeitpark"),
    erstelleTaskDaten("task-kids-3", "bucket-kids", 2, "Freizeitpark"),
    erstelleTaskDaten("task-kids-4", "bucket-kids", 3, "Freizeitpark"),
    erstelleTaskDaten("task-kids-5", "bucket-kids", 4, "Freizeitpark")
];                                                                                  //A8. Sämtliche Aufrufe von erstelleTaskDaten() sind abgeschlossen.
                                                                                        //Das taskArray enthält jetzt 20 eigenständige Datenobjekte.
                                                                                        //Im Quellcode stehen weiterhin die Funktionsaufrufe.
                                                                                        //Im Arbeitsspeicher enthält das Array jedoch deren Rückgabewerte.
                                                                                        //taskArray[0] enthält das erste Datenobjekt.
                                                                                        //taskArray[1] enthält das zweite Datenobjekt usw.
                                                                                        //Bis hierhin wurde noch kein einziger Task im HTML erzeugt.
                                                                                        //Gespeicherte Nutzereingaben wurden ebenfalls noch nicht geladen.
                                                                                        //Gib das vollständige Array an die aufrufende Stelle zurück.
                                                                                        //Rücksprung zu appData.tasks.
}
                                                                                
function erstelleStandardAppData()                                                  //A3. Erzeuge ein übergeordnetes Datenobjekt für sämtliche Anwendungsdaten.
{
    return {                                                                            //Erzeuge ein neues, eigenständiges Datenobjekt.

        version: 1,                                                                     //Versionsnummer der Datenstruktur.
                                                                                        //Ermöglicht später die Anpassung älterer gespeicherter Daten.

        buckets: erstelleStandardBuckets(),                                             //Rufe die Funktion erstelleStandardBuckets() auf.
                                                                                        //Sprung zu A4.
                                                                                        //Übernehme das zurückgegebene Array mit den vier Standard-Buckets.

        tasks: erstelleStandardTasks(),                                                 //Rufe die Funktion erstelleStandardTasks() auf.
                                                                                        //Sprung zu A5.
                                                                                        //Übernehme das zurückgegebene Array mit den
                                                                                        //20 vom Entwickler vorgegebenen Standard-Tasks.

        settings: {}                                                                    //Leeres Objekt für zukünftige Nutzereinstellungen.

    };                                                                                  //Gib das vollständige Datenobjekt an die aufrufende Stelle zurück.
}

const savedAppData = localStorage.getItem("lymData");                               //A1. Suche im Local Storage nach dem Schlüssel "lymData".
                                                                                        //Unter diesem Schlüssel sollen zukünftig sämtliche
                                                                                        //Anwendungsdaten gemeinsam gespeichert werden.
                                                                                        //Existiert der Schlüssel, wird der gespeicherte Inhalt
                                                                                        //als Zeichenkette (String) zurückgegeben.
                                                                                        //Existiert der Schlüssel nicht, wird null zurückgegeben.
                                                                                        //Speichere den Rückgabewert in savedAppData.

let appData;                                                                        //Deklariere die Variable appData.
                                                                                    //Zu diesem Zeitpunkt wurde ihr noch kein Wert zugewiesen.
                                                                                    //Ihr aktueller Wert ist daher undefined.

if (savedAppData === null)                                                          //A2. Prüfe, ob unter dem Schlüssel "lymData" bereits
{                                                                                       //Anwendungsdaten im Local Storage vorhanden sind.
    appData = erstelleStandardAppData();                                                //Falls keine Anwendungsdaten vorhanden sind,
                                                                                        //rufe die Funktion erstelleStandardAppData() auf.
                                                                                        //Sprung zu A3.
                                                                                        //Übernehme das zurückgegebene Datenobjekt in appData.
}
else
{
    try                                                                             //Versuche, die gespeicherten Anwendungsdaten zu laden.
    {
        appData = JSON.parse(savedAppData);                                         //Wandle die aus dem Local Storage ausgelesene
                                                                                    //Zeichenkette wieder in ein JavaScript-Datenobjekt um.
                                                                                    //Übernehme das Datenobjekt in appData.
    }
    catch (error)                                                                   //Falls die Umwandlung fehlschlägt, wird der aufgetretene
    {                                                                               //Fehler unter dem Parameter error zur Verfügung gestellt.
        console.error("Fehler beim Laden der Anwendungsdaten:", error);             //Gib die Fehlermeldung in der Konsole aus.
        alert("Deine gespeicherten Daten konnten nicht geladen werden.");           //Informiere den Nutzer über das Problem.
        throw error;                                                                //Brich die weitere Ausführung des Skripts bewusst ab.
    }
}

function erstelleStandardBuckets()                                                  //A4. Erzeuge die vier vom Entwickler vorgegebenen Standard-Buckets.
{
    return [                                                                            //Erzeuge ein neues Array mit vier eigenständigen Datenobjekten.
        {
            id: "bucket-life",                                                          //Eindeutige Identifikation des Buckets.
            title: "Life",                                                              //Angezeigter Name des Buckets.
            color: "life",                                                              //Farbzuordnung des Buckets.
            order: 0                                                                    //Horizontale Sortierposition des Buckets.
        },
        {
            id: "bucket-year",
            title: "Year",
            color: "year",
            order: 1
        },
        {
            id: "bucket-soon",
            title: "Soon",
            color: "soon",
            order: 2
        },
        {
            id: "bucket-kids",
            title: "Kids",
            color: "kids",
            order: 3
        }
    ];                                                                  //Gib das vollständige Array an die aufrufende Stelle zurück.
                                                                        //Der Funktionsaufruf wird gedanklich durch seinen Rückgabewert ersetzt.
}

appData.tasks.forEach(erstelleUndPlatziereTask);                            //2. Gehe durch das gesamte in appData enthaltene Task-Array und
                                                                                // führe für jedes darin enthaltene Datenobjekt die Funktion
                                                                                // erstelleUndPlatziereTask() aus.                              
                                                                                // Die Anzahl der Funktionsaufrufe entspricht der Anzahl der im taskArray enthaltenen Datenobjekte.
                                                                                // Sinngemäß
                                                                                // erstelleUndPlatziereTask(taskArray[0]);
                                                                                // erstelleUndPlatziereTask(taskArray[1]);      
                                                                            //22 Damit ist der erste Durchlauf vollständig abgeschlossen.
                                                                                // forEach() nimmt sich nun das nächste Datenobjekt aus dem Array:
                                                                                // taskArray[1]
                                                                                // Der gesamte Ablauf beginnt erneut.  
                                                                                                                                    
                                                                                //Das Array bestimmt die Anzahl, das Datenobjekt bestimmt den Inhalt, das Template bestimmt den Aufbau und die Bucket-ID bestimmt die Zugehörigkeit.

const tasks = document.querySelectorAll(".task");                           //Suche alle zuvor erzeugten Task-Karten auf der Seite und speichere sie als NodeList unter tasks.
const taskTitles = document.querySelectorAll(".task-title");                //Suche alle zuvor erzeugten Task-Titel auf der Seite und speichere sie als NodeList unter taskTitles.
                                                                        
//COUNTDOWN
//######### 

function countdownZaehler(task)
{
    const taskDateText = task.querySelector(".date span").innerText;

    if (taskDateText === "")
    {
        task.querySelector(".countdown span").innerText = "Ohne Termin";
        return;
    }

    const taskDate = new Date(formatiereDatumFuerInternenSpeicher(taskDateText) + "T00:00:00");    //Ergänze das Datum um die Uhrzeit 00:00:00.
                                                                                                   //Dadurch interpretiert JavaScript das Datum in der lokalen Zeitzone.
                                                                                                   //"23.05.2026" wird zu "2026-05-23", und wird mit new Date() aus Text zum Date-Objekt, das man für die Differenzbildung benötigt. Nur new Date() erzeugt das heutige Datum 
    const dateToday = new Date();
    
    const timeRemaining_ms = taskDate - dateToday;
    const timeRemaining_s = Math.ceil(timeRemaining_ms/1000);
    const timeRemaining_min = Math.ceil(timeRemaining_ms/1000/60);
    const timeRemaining_h = Math.ceil(timeRemaining_ms/1000/60/60);
    const zielTag = Date.UTC(taskDate.getFullYear(), taskDate.getMonth(), taskDate.getDate());      //Ermittle Jahr, Monat und Tag des Zieldatums ohne Uhrzeit.
    const heute = Date.UTC(dateToday.getFullYear(), dateToday.getMonth(), dateToday.getDate());     //Ermittle Jahr, Monat und Tag des heutigen Datums ohne Uhrzeit.

    const timeRemaining_day = (zielTag - heute) / 86400000;                                         //Berechne die Differenz der Kalendertage.
                                                                                                    //86400000 = Millisekunden eines Tages (1000*60*60*24).

    if(timeRemaining_day === 0)
        {
            task.querySelector(".countdown span").innerText = " HEUTE";
        }
            else if(timeRemaining_day < 0)
            {
                task.querySelector(".countdown span").innerText = " VORBEI";
            }
            else if(timeRemaining_day === 1)
            {
                task.querySelector(".countdown span").innerText = "1 Tag";                      //Bei einem verbleibenden Tag die Einzahl verwenden.
            }                
                else
                {
                    task.querySelector(".countdown span").innerText = timeRemaining_day + " Tage";
                }
}

function aktualisiereZaehler()
{
    tasks.forEach(countdownZaehler);

}
setInterval(aktualisiereZaehler, 1000);                                                         //führt ab der ersten Sekunde, jede weitere s aus.

//#################
//EDITIERBAR MACHEN
//#################

    //####
    //TASK
    //####

function editiereTask(task)
{
    function editiereTaskTitle(event)
    {   //console.log(event.target);
        task.querySelector(".task-title").contentEditable = true;
        task.querySelector(".task-title").focus();                                                  //behebt Bug, dass Cursor sporadisch nicht beim ersten Anklicken von Task-Titel erscheint
    }task.querySelector(".task-title").addEventListener("click", editiereTaskTitle);
    
    function bearbeitungBeenden()
        {
            task.querySelector(".task-title").contentEditable = false;
        }task.querySelector(".task-title").addEventListener("blur", bearbeitungBeenden);            //blur = Element verliert Focus. Sobald Benutzer Titel verlässt und Cursor nicht mehr blinkt. Das ist der Trigger, dass die Funktion startet. Also sobald der User woanders hinklickt und das Element seinen Fokus verliert.

}tasks.forEach(editiereTask);

    //#####
    //MODAL
    //#####

modalTitle.contentEditable = true;
document.querySelector("#modalDate").contentEditable = false;


//###################################################
//MODAL ÖFFNEN UND TEXT VON TASK TITLE IN MODAL LADEN
//###################################################

function durchlaufeTasks(task)
{ 
    let mouseDownBeginnImTaskTitel = false;
    let mouseUpEndeImTaskTitel = false;
    
    //ENTSCHEIDUNG MODAL ÖFFNEN
    //#########################

    function pruefeStartDesKlicks(event)                                                            //event = Objekt, das Informationen über den Klick enthält (wo geklickt, welche Taste, welches Element betroffen?)
    {
        mouseDownBeginnImTaskTitel = event.target.closest(".task-title") !== null;                  //event.target = das Element auf das geklickt wurde | event.currentTarget = Element, an dem der Event Listener hängt
    }task.addEventListener("mousedown", pruefeStartDesKlicks);                                      //closest() läuft vom geklickten Element die HTML-Hierarchie nach oben und sucht das erste passende Element (.task-title)
                                                                                                    //Beispiel <div class="task-title" <span> Life </span>. Klick auf Life ==> event target nicht task-title, sonder span. Closest sucht nach task-title, findet aber span, geht zum Elternelement und findet task-title. 
    function pruefeEndeDesKlicks(event)
    {
        mouseUpEndeImTaskTitel = event.target.closest(".task-title") !== null;
    }task.addEventListener("mouseup", pruefeEndeDesKlicks);

    function entscheideOeffneModal()
    {
        if(mouseDownBeginnImTaskTitel || mouseUpEndeImTaskTitel)                                    //wenn der Mausvorgang im Titel begonnen oder im Titel geendet hat, öffne das Modal nicht
        {
            mouseDownBeginnImTaskTitel = false; 
            mouseUpEndeImTaskTitel = false;                                                         //Setze die Information über das Ende des Mausklicks im Task-Titel zurück.
            return;                                                                                 //Verlässt Funktion
        }   
        
        //AKTUELLEN TASK FÜR RÜCKSPEICHERN VON MODAL IN TASK
        //##################################################
                                                                            
        currentTask = task;                                                                         //aktuellen Task speichern, um bei einer Eingabe im Modal diese in den richtigen Task zu speichern 

        uebertrageTaskDatenInModal();  

    }task.addEventListener("click", entscheideOeffneModal);    

    //FÜLLE MODAL MIT TASK DATEN
    //##########################

    function uebertrageTaskDatenInModal()                                               
                                                                            
    {                                                             
        const gefundenesTaskArrayObjekt = findeTaskArrayObjekt(currentTask);                        //Ermittle anhand der Task-ID das Datenobjekt des aktuell geöffneten Tasks.
                                                                                                    //Die Referenz auf dieses Datenobjekt steht anschließend innerhalb
                                                                                                    //der gesamten Funktion zur Verfügung.
        //TITLE
        //#####

        modalTitle.innerText = gefundenesTaskArrayObjekt.title;                                     //Übertrage den hinterlegten Titel aus dem Datenobjekt in das Modal.
                                                                                                    //Ist kein Titel hinterlegt, wird ein leerer String übertragen.
                                                                                                    //Dadurch wird der bisherige Inhalt entfernt und der CSS-Placeholder sichtbar.
         
        //LOCATION
        //########
        
        modalLocation.value = gefundenesTaskArrayObjekt.location;                                   //Übertrage den hinterlegten Ort aus dem Datenobjekt in das Modal.
         
        //DATE
        //####

        modalDate.value = gefundenesTaskArrayObjekt.date;                                           //Übertrage das Datum aus dem Datenobjekt in das Datumsfeld des Modals.
                                                                                                    //Das Datum liegt bereits im internen Format YYYY-MM-DD vor.
                                                                                                    //Eine erneute Formatierung ist daher nicht erforderlich.

        placeholderModalDateHidden();
        
        //LINK
        //####

        modalLink.value = gefundenesTaskArrayObjekt.link;                                           //Übertrage den im taskArray hinterlegten Link in das Modal.
        
        //MODAL-CHECKLIST-VISIT
        //#####################

        const savedChecklistVisits = gefundenesTaskArrayObjekt.checkVisit;                          //Hole das vollständige Visit-Array aus dem Datenobjekt des geöffneten Tasks.
        
        function initialisiereChecklistVisit(savedChecklistVisit, iChecklist)
        {
            //console.log("Initialisiere Index:", iChecklist);
           
            const checklistVisit = erstelleNeuesChecklistVisitElement();

            checklistVisit.querySelector(".checkboxVisit").checked = savedChecklistVisit.checked;
            checklistVisit.querySelector(".checklistVisitText").value = savedChecklistVisit.text;
            checklistVisit.dataset.order = savedChecklistVisit.order;
            
            if (checklistVisit.querySelector(".checkboxVisit").checked === true)
            {
                document.querySelector(".checkVisitDoneInner").append(checklistVisit);
            }else
            {
                document.querySelector(".checkVisitContent").append(checklistVisit);
            }

        }

        const checklistVisitsDOM = document.querySelectorAll(".checklistVisit");                //Ermittle alle aktuell im DOM vorhandenen Visit-Elemente.

        function loescheDOMChecklistVisit(checklistVisitDOM)
        {
            checklistVisitDOM.remove();                                                         //Entferne das jeweilige Checklistenelement aus dem DOM.
        }
        checklistVisitsDOM.forEach(loescheDOMChecklistVisit);                                   //Entferne sämtliche bisherigen Visit-Elemente unabhängig
                                                                                                //davon, ob der neu geöffnete Task Einträge besitzt.

        savedChecklistVisits.forEach(initialisiereChecklistVisit);                              //Erzeuge für jedes gespeicherte Datenobjekt ein Checklistenelement.
                                                                                                //Bei einem leeren Array wird die Funktion keinmal ausgeführt.

        steuereCheckVisitButton();                                                              //Aktualisiere den Erledigt-Button nach vollständiger Initialisierung.

         //MODAL-CHECKLIST-TO DO
        //#####################

                const savedChecklistToDos = gefundenesTaskArrayObjekt.checkToDo;                //Hole das vollständige ToDo-Array aus dem Datenobjekt des geöffneten Tasks.
        
        function initialisiereChecklistToDo(savedChecklistToDo, iChecklist)
        {   
            //console.log("Initialisiere Index:", iChecklist);
           
            const checklistToDo = erstelleNeuesChecklistToDoElement();

            checklistToDo.querySelector(".checkboxToDo").checked = savedChecklistToDo.checked;
            checklistToDo.querySelector(".checklistToDoText").value = savedChecklistToDo.text;
            checklistToDo.dataset.order = savedChecklistToDo.order;
            
            if (checklistToDo.querySelector(".checkboxToDo").checked === true)
            {
                document.querySelector(".checkToDoDoneInner").append(checklistToDo);
            }else
            {
                document.querySelector(".checkToDoContent").append(checklistToDo);
            }

        }

        const checklistToDosDOM = document.querySelectorAll(".checklistToDo");                  //Ermittle alle aktuell im DOM vorhandenen ToDo-Elemente.

        function loescheDOMChecklistToDo(checklistToDoDOM)
        {
            checklistToDoDOM.remove();                                                          //Entferne das jeweilige Checklistenelement aus dem DOM.
        }
        checklistToDosDOM.forEach(loescheDOMChecklistToDo);                                     //Entferne sämtliche bisherigen ToDo-Elemente unabhängig
                                                                                                //davon, ob der neu geöffnete Task Einträge besitzt.

        savedChecklistToDos.forEach(initialisiereChecklistToDo);                                //Erzeuge für jedes gespeicherte Datenobjekt ein Checklistenelement.
                                                                                                //Bei einem leeren Array wird die Funktion keinmal ausgeführt.

        steuereCheckToDoButton();                                                               //Aktualisiere den Erledigt-Button nach vollständiger Initialisierung.

        //MODAL OEFFNEN
        //#############

        modal.classList.add("open");                                                                    
    };                                                                      
    
};
tasks.forEach(durchlaufeTasks);                                                 //forEach übergibt nacheinander Listenelemente von tasks an die Funktion

//########################################
//MODAL EDITIERUNGEN IN TASK RÜCKSPEICHERN
//########################################

//TASK-TITLE
//##########

function speichereModalTitleInTask()
{
    bereinigeLeerenTitel(modalTitle);                                           //Bereinige den Modal-Titel vor der Übertragung in den Task.

    const gefundenesTaskArrayObjekt = findeTaskArrayObjekt(currentTask);        //Ermittle das Datenobjekt des aktuell geöffneten Tasks.
    gefundenesTaskArrayObjekt.title = modalTitle.innerText;                     //Übertrage den aktuellen Modal-Titel unmittelbar in das taskArray.

    currentTask.querySelector(".task-title").innerText = modalTitle.innerText;  //Übertrage den Modal-Titel in die sichtbare Taskkarte.
    speichereAppData();                                                             //Rufe die zentrale Speicherfunktion auf.
                                                                                    //Das zuvor eingegebene Datum ist bereits im zugehörigen
                                                                                    //Task-Datenobjekt innerhalb von appData enthalten.
                                                                                    //Sprung zu S1.
}
modalTitle.addEventListener("input", speichereModalTitleInTask);

//LOCATION
//########

function speichereModalLocationInTask()
{
    const gefundenesTaskArrayObjekt = findeTaskArrayObjekt(currentTask);            //Ermittle das Datenobjekt des aktuell geöffneten Tasks.
    gefundenesTaskArrayObjekt.location = modalLocation.value;                       //Übertrage den aktuellen Ort in das taskArray.
    currentTask.querySelector(".location span").innerText = modalLocation.value;
    speichereAppData();                                                             //Rufe die zentrale Speicherfunktion auf.
                                                                                    //Das zuvor eingegebene Datum ist bereits im zugehörigen
                                                                                    //Task-Datenobjekt innerhalb von appData enthalten.
                                                                                    //Sprung zu S1.
}
modalLocation.addEventListener("input", speichereModalLocationInTask);

//DATE
//####

function speichereModalDateInTask()
{
    const gefundenesTaskArrayObjekt = findeTaskArrayObjekt(currentTask);            //Ermittle das Datenobjekt des aktuell geöffneten Tasks.
    gefundenesTaskArrayObjekt.date = modalDate.value;                               //Übertrage das Datum im internen Format YYYY-MM-DD in das taskArray.
    currentTask.querySelector(".date span").innerText = formatiereDatumFuerAnzeige(modalDate.value); 
    speichereAppData();                                                             //Rufe die zentrale Speicherfunktion auf.
                                                                                    //Das zuvor eingegebene Datum ist bereits im zugehörigen
                                                                                    //Task-Datenobjekt innerhalb von appData enthalten.
                                                                                    //Sprung zu S1.
}
modalDate.addEventListener("input", speichereModalDateInTask);

//COUNTDOWN
//#########

modalDate.addEventListener("input", aktualisiereZaehler);

//########################## 
//SPEICHERE IN LOCAL STORAGE
//##########################

//TASK
//####

function taskTitlesEditierenUndSpeichern (taskTitle)                                                                          
{   
    const taskDOM = taskTitle.closest(".task");                                         //Gehe vom Titel nach oben zum zugehörigen Task.
    
    const gefundenesTaskArrayObjekt = findeTaskArrayObjekt(taskDOM);                    //Rufe die Funktion findeTaskArrayObjekt auf und übergebe das HTML-Element taskDOM.
                                                                                        //Speichere die zurückgegebene Referenz auf das gefundene Datenobjekt.    
    function speichereTaskTitleAenderungen()                                            //(), die Funktion erwartet keine Eingabewerte                                                                                                                                      
    {
        bereinigeLeerenTitel(taskTitle);                                                //Bereinige den Task-Titel vor dem Speichern.
        gefundenesTaskArrayObjekt.title = taskTitle.innerText;                          //Übertrage den aktuellen Titel in das gefundene Datenobjekt.
                                                                                            //Durch die Referenz wird unmittelbar das Originalobjekt im
                                                                                            //taskArray verändert. Ein Zurückschreiben ist nicht erforderlich.
        speichereAppData();                                                             //Rufe die zentrale Speicherfunktion auf.
                                                                                        //Der zuvor eingegebene Link ist bereits im zugehörigen
                                                                                        //Task-Datenobjekt innerhalb von appData enthalten.
                                                                                        //Sprung zu S1.                                                                       
    }
    taskTitle.addEventListener("input", speichereTaskTitleAenderungen);                 //"input" = User-Eingabe ist Trigger, um Funktion auszulösen. Funktion erst auslößen, wenn Inhalt verändert wurde
}                                                                                       //!!!!Ein EventListener merkt sich innerhalb einer forEach Funktion immer seine Umgebung in der er erstellt wurde. Im ersten Durchlauf merkt er sich den Wert des entsprechenden Tasks und den zugehörigen StorageKey. Bei einer Eingabe wird genau der EventListener zum passenden Task aktiv und nutzt seine gemerkten Werte.
taskTitles.forEach(taskTitlesEditierenUndSpeichern);                                    //Gehe alle Tasks-Titel nacheinander durch.

//MODAL
//#####

//LINK
//####

function speichereModalLinkAenderungen()
{
    const gefundenesTaskArrayObjekt = findeTaskArrayObjekt(currentTask);            //Ermittle das Datenobjekt des aktuell geöffneten Tasks.
    gefundenesTaskArrayObjekt.link = modalLink.value;                               //Übertrage den aktuellen Link in das taskArray.

    speichereAppData();                                                             //Rufe die zentrale Speicherfunktion auf.
                                                                                    //Der zuvor eingegebene Link ist bereits im zugehörigen
                                                                                    //Task-Datenobjekt innerhalb von appData enthalten.
                                                                                    //Sprung zu S1.
}
modalLink.addEventListener("input", speichereModalLinkAenderungen);

//CHECKLIST
//#########

//CHECKLIST VISIT

function pruefeChecklistTexteingabe(event)
{
    if (event.target.classList.contains("checklistVisitText"))                      //Prüfe, ob die Eingabe aus einem Textfeld der Visit-Checkliste stammt.
    {
        speichereAlleChecklistVisits();                                             //Speichere sämtliche Visit-Elemente im taskArray und Local Storage.
    }
    else if (event.target.classList.contains("checklistToDoText"))                  //Prüfe, ob die Eingabe aus einem Textfeld der ToDo-Checkliste stammt.
    {
        speichereAlleChecklistToDos();                                              //Speichere sämtliche ToDo-Elemente im taskArray und Local Storage.
    }
}

function speichereAlleChecklistVisits()
{
    const aktuelleChecklistVisits = document.querySelectorAll(".checklistVisit");

    checklistVisitArray = [];
    
    function uebertrageChecklistVisitInArray (aktuelleChecklistVisit, iChecklist)
    {
        checklistVisitArray[iChecklist] = 
        {
            checked: aktuelleChecklistVisit.querySelector(".checkboxVisit").checked,
            text: aktuelleChecklistVisit.querySelector(".checklistVisitText").value,
            order: Number(aktuelleChecklistVisit.dataset.order)
        };
    }aktuelleChecklistVisits.forEach(uebertrageChecklistVisitInArray);

        //console.log(checklistVisitArray);

    const gefundenesTaskArrayObjekt = findeTaskArrayObjekt(currentTask);                                //Ermittle das Datenobjekt des aktuell geöffneten Tasks.
    gefundenesTaskArrayObjekt.checkVisit = checklistVisitArray;                                         //Übertrage das vollständige Array aller Visit-Checklistenelemente
                                                                                                        //in das zugehörige Datenobjekt im taskArray.

        speichereAppData();                                                             //Rufe die zentrale Speicherfunktion auf.
                                                                                                        //Das zuvor aktualisierte checklistVisitArray ist bereits
                                                                                                        //im zugehörigen Task-Datenobjekt innerhalb von appData enthalten.
                                                                                                        //Sprung zu S1.
}

//CHECKLIST VISIT TEXT

checkVisitScrollArea.addEventListener("input", pruefeChecklistTexteingabe);


//CHECKLIST TO DO

function speichereAlleChecklistToDos()
{
    const aktuelleChecklistToDos = document.querySelectorAll(".checklistToDo");

    checklistToDoArray = [];
    
    function uebertrageChecklistToDoInArray (aktuelleChecklistToDo, iChecklist)
    {
        checklistToDoArray[iChecklist] = 
        {
            checked: aktuelleChecklistToDo.querySelector(".checkboxToDo").checked,
            text: aktuelleChecklistToDo.querySelector(".checklistToDoText").value,
            order: Number(aktuelleChecklistToDo.dataset.order)
        };
    }aktuelleChecklistToDos.forEach(uebertrageChecklistToDoInArray);

    const gefundenesTaskArrayObjekt = findeTaskArrayObjekt(currentTask);                            //Ermittle das Datenobjekt des aktuell geöffneten Tasks.
    gefundenesTaskArrayObjekt.checkToDo = checklistToDoArray;                                       //Übertrage das vollständige Array aller ToDo-Checklistenelemente
                                                                                                    //in das zugehörige Datenobjekt im taskArray.

    speichereAppData();                                                                             //Rufe die zentrale Speicherfunktion auf.
                                                                                                    //Das zuvor aktualisierte checklistToDoArray ist bereits
                                                                                                    //im zugehörigen Task-Datenobjekt innerhalb von appData enthalten.
                                                                                                    //Speichere sämtliche Anwendungsdaten im Local Storage.
                                                                                                    //Sprung zu S1. 
}

//CHECKLIST VISIT TEXT

checkToDoScrollArea.addEventListener("input", pruefeChecklistTexteingabe);


//###############
//MODAL SCHLIEßEN
//###############

modalClose.addEventListener("click", () =>                                  //Die Funktion wird ausgeführt, sobald ein Klick auf einen Task erfolgt ==> wende Event Listener auf task. an
{
    modal.classList.remove("open");
});

modal.addEventListener("mousedown", (event) =>                              //mousedown, bedeutet Maustaste wird nach unten gedrückt. Ein Click wäre drücken und wieder loslassen.
{                                                                           
    mouseDownOnModalBackground = event.target == modal;
});

modal.addEventListener("click", (event) =>                                  
{
    if(mouseDownOnModalBackground && event.target == modal)                 //hier wird geprüft, ob sowohl das Drücken, als auch das Loslassen der Maustaste auf dem Modalhintergrund erfolgten. Damit wird ein unbeabsichtigtes Schließen beim Markieren von Text vermieden (Drücken im Modal, Markieren und Ziehen bis Modal Hintergrund, loslassen)
    {                                                                       //Achtung Bubbling aktiv, oberstes Element bekommt immer die Akionen der Kinder mit. Geschäftsführer weiß, was Teamleiter, Mitarbeiter und Praktikanten machen. Der Praktikant aber nicht, was die darüber machen. 
        modal.classList.remove("open");                                     //Darum hier eine if-Abfrage auf richtigen Klick erforderlich. Beim "modal Close" = dem X-Button nicht nötig, da er das untergeordnete Element ist.
    }

    mouseDownOnModalBackground = false;                                    //Setze die Information über den Beginn des Mausklicks zurück.
});

document.addEventListener("keydown", (event) =>
{
    //console.log(event.key);
    if(event.key == "Escape" && modal.classList.contains("open"))
    {
        modal.classList.remove("open");
    }
});

//#################
//MODAL DATE STYLEN
//#################

function oeffneDatePicker()
{    
    if (modalDate.showPicker)                                               //Sicherheitsprüfun. "showPicker" ist eine Methode des Date-Inputs, mit der JavaScript den nativen Kalender öffnen kann. Hier Abfrage, ob modal Date überhaupt die Funktion showPicker besitzt. Wenn der Brwoser unterstützt, dann wahr
    {
        modalDate.showPicker();
    }
}modalDate.addEventListener("click", oeffneDatePicker);
//console.log(modalDate.value);

function placeholderModalDateHidden()
{
    if(modalDate.value === "")
    {
        modalDate.classList.add("dateHidden");
    }else
    {
        modalDate.classList.remove("dateHidden");
    }
}modalDate.addEventListener("input", placeholderModalDateHidden);

//###############
//MODAL CHECKLIST
//###############

const hideVisitButtonNumber = document.querySelector("#hideVisitButtonNumber");
hideVisitButtonNumber.innerHTML = AnzahlCheckboxVisitDone;
const hideVisitButtonTitle = document.querySelector("#hideVisitButtonTitle");
hideVisitButtonTitle.innerHTML = "Erlebt";

const hideToDoButtonNumber = document.querySelector("#hideToDoButtonNumber");
hideToDoButtonNumber.innerHTML = AnzahlCheckboxToDoDone;
const hideToDoButtonTitle = document.querySelector("#hideToDoButtonTitle");
hideToDoButtonTitle.innerHTML = "Erlebt";

//CHECKLIST ITEM AUSBLENDEN
//#########################

//##### VISIT #####

const checkboxVisits = document.querySelectorAll(".checkboxVisit");
const checklistVisitsContent = checkVisitContent.querySelectorAll(".checklistVisit");
const checklistVisitsDoneInner= checkVisitDoneInner.querySelectorAll(".checklistVisit");

if(AnzahlCheckboxVisitDone === 0)
{
    document.querySelector("#hideVisitButton").classList.add("ausgeblendet");                   //Done-Bereich ausblenden, wenn kein Element abgehakt ist
}

function vergebeChecklistVisitReihenfolge(checklistVisit, index)
{
    checklistVisit.dataset.order = index;
    //console.log(checklistVisit.dataset.order);
}
checklistVisitsContent.forEach(vergebeChecklistVisitReihenfolge);                                  //Die Checklisten im Content-Bereich werden duruchnummeriert
checklistVisitsDoneInner.forEach(vergebeChecklistVisitReihenfolge);                                  //Die Checklisten im Done-Bereich werden durchnummeriert

function aktiviereCheckboxVisit(checkboxVisit)
{
    checkboxVisit.addEventListener("change", pruefeCheckboxAktivVisit);
}checkboxVisits.forEach(aktiviereCheckboxVisit);

function pruefeCheckboxAktivVisit (event)
{
    const aktuellesChecklistVisit = event.target.closest(".checklistVisit");                    //Checklist, dessen Checkbox angeklickt wurde
    
    //console.log(aktuellesChecklistVisit);
    //console.log(aktuelleReihenfolge);

    if(event.target.checked === true)                                                            //Wenn das Element abgehakt wurde, dann...
    {        
        checkVisitDoneInner.append(aktuellesChecklistVisit);
        
        steuereCheckVisitButton ();
    }else
    {
        //console.log("checkbox deaktiviert");
        
        if(checkVisitDoneContent.classList.contains("ausgeblendet") !== true)                        //Wenn Fenster "Erledig" geöffnet
        {
            checkVisitDoneContent.style.maxHeight = checkVisitDoneContent.scrollHeight + "px";                 
        }

        document.querySelector(".checkVisitContent").append(aktuellesChecklistVisit);       //Wenn Checkbox Haken entfernt, dann nimm nicht nur Checkbox, sondern komplettes Element mit Text und verschiebe es
        steuereCheckVisitButton ();
    }
    const checklistVisitsContent = checkVisitContent.querySelectorAll(".checklistVisit");
    const checklistVisitsDoneInner= checkVisitDoneInner.querySelectorAll(".checklistVisit");

    checklistVisitsContent.forEach(vergebeChecklistVisitReihenfolge);                                
    checklistVisitsDoneInner.forEach(vergebeChecklistVisitReihenfolge); 

    speichereAlleChecklistVisits();
}


//##### TO-DO #####

const checkboxToDos = document.querySelectorAll(".checkboxToDo");
const checklistToDosContent = checkToDoContent.querySelectorAll(".checklistToDo");
const checklistToDosDoneInner= checkToDoDoneInner.querySelectorAll(".checklistToDo");

if(AnzahlCheckboxToDoDone === 0)
{
    document.querySelector("#hideToDoButton").classList.add("ausgeblendet");                   //Done-Bereich ausblenden, wenn kein Element abgehakt ist
}

function vergebeChecklistToDoReihenfolge(checklistToDo, index)
{
    checklistToDo.dataset.order = index;
    //console.log(checklistVisit.dataset.order);
}
checklistToDosContent.forEach(vergebeChecklistToDoReihenfolge);                                  //Die Checklisten im Content-Bereich werden duruchnummeriert
checklistToDosDoneInner.forEach(vergebeChecklistToDoReihenfolge);                                  //Die Checklisten im Done-Bereich werden durchnummeriert

function aktiviereCheckboxToDo(checkboxToDo)
{
    checkboxToDo.addEventListener("change", pruefeCheckboxAktivToDo);
}checkboxToDos.forEach(aktiviereCheckboxToDo);

function pruefeCheckboxAktivToDo (event)
{
    const aktuellesChecklistToDo = event.target.closest(".checklistToDo");                    //Checklist, dessen Checkbox angeklickt wurde
    
    //console.log(aktuellesChecklistVisit);
    //console.log(aktuelleReihenfolge);

    if(event.target.checked === true)                                                            //Wenn das Element abgehakt wurde, dann...
    {        
        checkToDoDoneInner.append(aktuellesChecklistToDo);
        
        steuereCheckToDoButton ();
    }else
    {
        //console.log("checkbox deaktiviert");
        
        if(checkToDoDoneContent.classList.contains("ausgeblendet") !== true)                        //Wenn Fenster "Erledig" geöffnet
        {
            checkToDoDoneContent.style.maxHeight = checkToDoDoneContent.scrollHeight + "px";                 
        }

        document.querySelector(".checkToDoContent").append(aktuellesChecklistToDo);       //Wenn Checkbox Haken entfernt, dann nimm nicht nur Checkbox, sondern komplettes Element mit Text und verschiebe es
        steuereCheckToDoButton ();
    }
    const checklistToDosContent = checkToDoContent.querySelectorAll(".checklistToDo");
    const checklistToDosDoneInner= checkToDoDoneInner.querySelectorAll(".checklistToDo");

    checklistToDosContent.forEach(vergebeChecklistToDoReihenfolge);                                
    checklistToDosDoneInner.forEach(vergebeChecklistToDoReihenfolge); 

    speichereAlleChecklistToDos();
}

//CHECKLISTE HINZUFUEGEN
//######################

function erstelleNeuesChecklistVisitElement()
{
    const neuesChecklistVisitElement = document.createElement("div");
    neuesChecklistVisitElement.classList.add("checklistVisit");
    neuesChecklistVisitElement.classList.add("checklist");

    //neuesChecklistVisitElement.dataset.order = document.querySelectorAll(".checklistVisit").length;
    neuesChecklistVisitElement.dataset.order = checkVisitContent.querySelectorAll(".checklistVisit").length;

    const neuesDragHandle = document.createElement("div");
    neuesDragHandle.classList.add("dragHandle");
    neuesDragHandle.textContent = "::";
    aktiviereDragHandle (neuesDragHandle);

    neuesChecklistVisitElement.append(neuesDragHandle);

    const neueCheckboxVisit = document.createElement("input");
    neueCheckboxVisit.type = "checkbox";
    neueCheckboxVisit.classList.add("checkboxVisit");
    neueCheckboxVisit.addEventListener("change", pruefeCheckboxAktivVisit);

    neuesChecklistVisitElement.append(neueCheckboxVisit);

    const neuerChecklistVisitText = document.createElement("input");
    neuerChecklistVisitText.type = "text";
    neuerChecklistVisitText.classList.add("checklistVisitText");

    neuesChecklistVisitElement.append(neuerChecklistVisitText);

    const neuesLoescheChecklistVisit = document.createElement("div");
    neuesLoescheChecklistVisit.classList.add("loescheChecklistVisit");
    neuesLoescheChecklistVisit.classList.add("loescheChecklist");
    neuesLoescheChecklistVisit.textContent = "x";

    neuesChecklistVisitElement.append(neuesLoescheChecklistVisit);

    return neuesChecklistVisitElement;
}

function fuegeNeuesChecklistVisitElementhinzu()
{
    const neuesChecklistVisitElement = erstelleNeuesChecklistVisitElement();

    checkVisitContent.append(neuesChecklistVisitElement);
    
    const checklistVisitsContent = checkVisitContent.querySelectorAll(".checklistVisit");
    const checklistVisitsDoneInner= checkVisitDoneInner.querySelectorAll(".checklistVisit");

    //console.log("NEUES ELEMENT");

    checklistVisitsContent.forEach(vergebeChecklistVisitReihenfolge);                                
    checklistVisitsDoneInner.forEach(vergebeChecklistVisitReihenfolge);

    speichereAlleChecklistVisits();

}checkVisitNewChecklistItem.addEventListener("click", fuegeNeuesChecklistVisitElementhinzu);

function erstelleNeuesChecklistToDoElement()
{
    const neuesChecklistToDoElement = document.createElement("div");
    neuesChecklistToDoElement.classList.add("checklistToDo");
    neuesChecklistToDoElement.classList.add("checklist");

    neuesChecklistToDoElement.dataset.order = checkToDoContent.querySelectorAll(".checklistToDo").length;

    const neuesDragHandle = document.createElement("div");
    neuesDragHandle.classList.add("dragHandle"); 
    neuesDragHandle.textContent = "::";
    aktiviereDragHandle (neuesDragHandle);

    neuesChecklistToDoElement.append(neuesDragHandle);

    const neueCheckboxToDo = document.createElement("input");
    neueCheckboxToDo.type = "checkbox";
    neueCheckboxToDo.classList.add("checkboxToDo");
    neueCheckboxToDo.addEventListener("change", pruefeCheckboxAktivToDo);

    neuesChecklistToDoElement.append(neueCheckboxToDo);

    const neuerChecklistToDoText = document.createElement("input");
    neuerChecklistToDoText.type = "text";
    neuerChecklistToDoText.classList.add("checklistToDoText");

    neuesChecklistToDoElement.append(neuerChecklistToDoText);

    const neuesLoescheChecklistToDo = document.createElement("div");
    neuesLoescheChecklistToDo.classList.add("loescheChecklistToDo");
    neuesLoescheChecklistToDo.classList.add("loescheChecklist");
    neuesLoescheChecklistToDo.textContent = "x";

    neuesChecklistToDoElement.append(neuesLoescheChecklistToDo);

    return neuesChecklistToDoElement;
}

function fuegeNeuesChecklistToDoElementhinzu()
{
    const neuesChecklistToDoElement = erstelleNeuesChecklistToDoElement();
    
    checkToDoContent.append(neuesChecklistToDoElement);                                         //Eltern-Element.append(Kind-Element); Füge Kind an letzte Stelle des Eltern-Elements

    const checklistToDosContent = checkToDoContent.querySelectorAll(".checklistToDo");
    const checklistToDosDoneInner = checkToDoDoneInner.querySelectorAll(".checklistToDo");

    //console.log("NEUES ELEMENT");

    checklistToDosContent.forEach(vergebeChecklistToDoReihenfolge);                                
    checklistToDosDoneInner.forEach(vergebeChecklistToDoReihenfolge);

    speichereAlleChecklistToDos();

}checkToDoNewChecklistItem.addEventListener("click", fuegeNeuesChecklistToDoElementhinzu);

//CHECKLISTE VERSCHIEBEN
//######################

const dragHandles = document.querySelectorAll(".dragHandle");
let newChecklistShadow = null; 
let startDrag = null;
let startDragSection = null;
let dragPreview = null; 
let dragOffsetX = null; 
let dragOffsetY = null;
let dragStartX = null; 
let dragStartY = null; 

function aktiviereDragHandle (dragHandle)
{
    dragHandle.addEventListener("pointerdown", startePointer);
    dragHandle.addEventListener("pointermove", bewegePointer);
}dragHandles.forEach(aktiviereDragHandle);

document.addEventListener("pointerup", beendePointer);                          //pointerup darf überall passieren, pointerdown muss auf dem Handle passieren, sonst kein Drag

function startePointer (event)
{
    //console.log(event.currentTarget);                                         //currentTarget = genau das Element, an dem der Listener hängt. Für das tatsächlich gedrückte Element, sollte es ein Kind sein, nutzt man event.target

    event.preventDefault();                                                     //preventDefault = verhindert Browser-Standardaktionen, wie Icons einblenden, Focus etc.

    event.currentTarget.setPointerCapture(event.pointerId);                     //DragHandle wird beim Ziehen über css aus dem sichtbaren Bereich geschoben, was dann unter der Maus ist ist das preview/der clone. Event wird auf dem ursprünglichne Element festgehalten. PointerID sagt, ob Maus, Finger etc. pointerup wirkt immer auf dem Element auf dem losgelassen. Diese Funktion stellt sicher, dass er dort wirkt, wo gegriffen wurde
    startDrag = event.currentTarget.closest(".checklist");                      //auf welchem checklist Visit ist der Drag gestartet?                            
    //###### POSITION ERFASSEN ######

    const startDragRect = startDrag.getBoundingClientRect();                    //Rect = Rechteck. Wo genau liegt dieses Element (im Rechteck) gerade im sichtbaren Browserfenster und wie groß ist es?
                                                                                /*{
                                                                                top: xxx,
                                                                                left: xxx,
                                                                                right: xxx,
                                                                                bottom: xxx, 
                                                                                width: xxx, 
                                                                                height: xxx
                                                                                }*/
    
    dragOffsetX = event.clientX - startDragRect.left;                           //event.clientX/Y = Position von Maus/Finger
    dragOffsetY = event.clientY - startDragRect.top;                            //startDragRect.left/top = Position der Karte im Browser
                                                                                //Differenz daraus = wo innerhalb der Karte angefasst

    dragStartX = event.clientX;                                                 //event.clientX/Y = Position von Maus/Finger
    dragStartY = event.clientY;

    //##### SHADOW ERZEUGEN ######

    newChecklistShadow = document.createElement("div");                         //Schattenelement als Platzhalter erzeugen
    newChecklistShadow.classList.add("checklistShadow");                        //Schattenelement mit Classlist versehen
    startDrag.before(newChecklistShadow);                                       //Shadow vor gegriffenen Element einfügen

    //##### DRAG PREVIEW ERZEUGEN #####

    dragPreview = startDrag.cloneNode(true);                                    //Erzeugt Kopie des kompletten gegriffenen Elements. True bedeutet nicht nur äußeres Element zu kopieren, sondern auch alle Kinder.
    dragPreview.classList.add("dragPreview");                                   //Preview mit CSS Klasse versehen
    dragPreview.style.width = startDragRect.width + "px";                       //Ermitteln der Breite des gegriffenen Elements

    document.body.append(dragPreview);                                          //hängt Prieview direkt an body, damit sie nicht von Overflow: hidden abgeschnitten wird. Über fixed im css und Koordinatendefinition erfolgt die Platzierung                         

    startDrag.classList.add("checklistDragAktiv");                              //CSS schiebt das Originalelement aus dem sichtbaren Bereich

    dragPreview.style.left = dragStartX - dragOffsetX + "px";                   //Positioniert an Stelle des Originalelements   
    dragPreview.style.top = dragStartY - dragOffsetY + "px";

    //##### BEREICH CONTENT ODER DONE ERFASSEN #####
    
    if (event.currentTarget.closest(".checkVisitScrollArea") !== null)
    {
        if (event.currentTarget.closest(".checkVisitContent") !== null)             //in welchem Bereich startet Drag
        {
            startDragSection = "visitNotDone";
        }
            else if (event.currentTarget.closest(".checkVisitDoneContent") !== null)
            {
                startDragSection = "visitDone";
            }
    }else if (event.currentTarget.closest(".checkToDoScrollArea") !== null)
    {
        if (event.currentTarget.closest(".checkToDoContent") !== null)             
        {
            startDragSection = "ToDoNotDone";
        }
            else if (event.currentTarget.closest(".checkToDoDoneContent") !== null)
            {
                startDragSection = "ToDoDone";
            }
    }
        
    //console.log(startDrag);
    //console.log(startDragSection);
}

let dragOver = null;
let dragOverYPosition = null;
let dragOvermiddle = null; 
let dragOverDragSection = null; 

function bewegePointer(event)
{
    //##### PREVIEW UNTER POINTER POSITIONIEREN #####

    if (dragPreview === null)
    {
        return;
    }

    dragPreview.style.left = event.clientX - dragOffsetX + "px";        //Drag-Handle von Vorschau unter Griffpoition positionieren
    dragPreview.style.top = event.clientY - dragOffsetY + "px";

    event.currentTarget.setPointerCapture(event.pointerId);             //obwohl das Element nicht mehr unter der Maus ist (aus dem sichtbaren Bereich geschoben), bekommt es noch die events
                                                                        //pointer iD wichtig für Touch. Da mehrere Finger auf dem Touch sein können

    //##### ELEMENT UNTER POINTER IDENTIFIZIEREN #####

    const elementUnterPointer = document.elementFromPoint               //Funktion elementFromPoint bekommt Koordinaten genannt. Anschließed gibt sie das Element an dieser Stelle aus. Hier das Handle.
    (
        event.clientX,
        event.clientY
    );

    let checklistUnterPointer = null; 

    if (elementUnterPointer !== null)
    {
        checklistUnterPointer = elementUnterPointer.closest(".checklist"); // gehe vom Handle zum Checklistenelement und speichere das Checklistenelement auf dessen Handle das Event liegt
    }

    //##### BEREICH CONTENT ODER DONE ERFASSEN #####

    let bereichUnterPointer = null; 

    if(elementUnterPointer !== null)
    {
        if (elementUnterPointer.closest(".checkVisitScrollArea") !== null)
        {
            if (elementUnterPointer.closest(".checkVisitContent") !== null)
            {
                bereichUnterPointer = "visitNotDone";   
            }
                else if (elementUnterPointer.closest(".checkVisitDone") !== null)
                {
                    bereichUnterPointer = "visitDone";   
                }
        }else if (elementUnterPointer.closest(".checkToDoScrollArea") !== null)
        {
            if (elementUnterPointer.closest(".checkToDoContent") !== null)
            {
                bereichUnterPointer = "ToDoNotDone";   
            }
                else if (elementUnterPointer.closest(".checkToDoDone") !== null)
                {
                    bereichUnterPointer = "ToDoDone";   
                }
        }
    }
       
    

    //##### SCHATTEN VERSCHIEBEN #####

    if (checklistUnterPointer !== null)                                     //Abfrage, falls es kein Element über dem Element unter dem Pointer
    {
        const checklistRechteck = checklistUnterPointer.getBoundingClientRect();
        const mitte = checklistRechteck.top + checklistRechteck.height / 2;

        if (event.clientY < mitte)
        {
            if (startDragSection === "visitNotDone" && bereichUnterPointer === "visitNotDone")
            {
                checkVisitContent.insertBefore(newChecklistShadow, checklistUnterPointer);
            }
                else if (startDragSection === "visitDone" && bereichUnterPointer === "visitDone")
                {
                    checkVisitDoneInner.insertBefore(newChecklistShadow, checklistUnterPointer);
                }
            else if (startDragSection === "ToDoNotDone" && bereichUnterPointer === "ToDoNotDone")
            {
                checkToDoContent.insertBefore(newChecklistShadow, checklistUnterPointer);
            }
                else if (startDragSection === "ToDoDone" && bereichUnterPointer === "ToDoDone")
                {
                    checkToDoDoneInner.insertBefore(newChecklistShadow, checklistUnterPointer);
                }
        }
            else
            {
                if (startDragSection === "visitNotDone" && bereichUnterPointer === "visitNotDone")
                {
                    checkVisitContent.insertBefore(newChecklistShadow, checklistUnterPointer.nextElementSibling);
                }
                    else if (startDragSection === "visitDone" && bereichUnterPointer === "visitDone")
                    {
                        checkVisitDoneInner.insertBefore(newChecklistShadow, checklistUnterPointer.nextElementSibling);
                    }
                else if (startDragSection === "ToDoNotDone" && bereichUnterPointer === "ToDoNotDone")
                {
                    checkToDoContent.insertBefore(newChecklistShadow, checklistUnterPointer.nextElementSibling);
                }
                    else if (startDragSection === "ToDoDone" && bereichUnterPointer === "ToDoDone")
                    {
                        checkToDoDoneInner.insertBefore(newChecklistShadow, checklistUnterPointer.nextElementSibling);
                    }
            }
    }
}

function beendePointer ()
{
    if (startDrag === null)                                         //Prüfe, ob überhaupt ein Drag-Vorgang gestartet wurde.
    {
        return;                                                     //Falls kein Drag gestartet wurde, verlasse die Funktion sofort.
    }                                                               //Verhindert, dass bei jedem beliebigen Loslassen der Maustaste
                                                                    //beide Checklisten unnötig gespeichert werden.

    if (newChecklistShadow !== null)
    {
        newChecklistShadow.replaceWith(startDrag);                  //ersetzt den Schatten durch das Originalelement. Ausschließliches zurückholen inden sichtbaren Bereich, würde das Element an seine alte Stelle zurückbringen
    }

    startDrag.classList.remove("checklistDragAktiv");               //Originalelement in den sichtbaen Bereich zurückholen

    const checklistVisitsContent = checkVisitContent.querySelectorAll(".checklistVisit");
    const checklistVisitsDoneInner= checkVisitDoneInner.querySelectorAll(".checklistVisit");

    const checklistToDosContent = checkToDoContent.querySelectorAll(".checklistToDo");
    const checklistToDosDoneInner= checkToDoDoneInner.querySelectorAll(".checklistToDo");

    checklistVisitsContent.forEach(vergebeChecklistVisitReihenfolge);                                
    checklistVisitsDoneInner.forEach(vergebeChecklistVisitReihenfolge); 

    checklistToDosContent.forEach(vergebeChecklistToDoReihenfolge);                                
    checklistToDosDoneInner.forEach(vergebeChecklistToDoReihenfolge); 

    if (dragPreview !== null)
    {
        dragPreview.remove();                                       //Prieview entfernen
        dragPreview = null;
    }

    if (startDrag.classList.contains("checklistVisit"))             //Prüfe, ob das ursprünglich gegriffene Element zur Visit-Checkliste gehört.
    {
        speichereAlleChecklistVisits();                             //Speichere ausschließlich die Visit-Checkliste.
    }
    else if (startDrag.classList.contains("checklistToDo"))         //Prüfe, ob das ursprünglich gegriffene Element zur ToDo-Checkliste gehört.
    {
        speichereAlleChecklistToDos();                              //Speichere ausschließlich die ToDo-Checkliste.
    }

    dragOffsetX = null;
    dragOffsetY = null;
    dragStartX = null; 
    dragStartY = null; 
    
    newChecklistShadow = null;
    startDrag = null;
    startDragSection = null; 
}

//CHECKLISTE LOESCHEN
//###################

const modalChecklist = document.querySelector(".modalChecklist");

function loescheChecklist(event)
{
    //console.log(event.target.closest(".loescheChecklistVisit"));
    //console.log(Number(event.target.closest(".checklistVisit").dataset.order));
    //console.log(Number(event.target.closest(".checklistToDo").dataset.order));

    if((event.target.closest(".loescheChecklistVisit") || event.target.closest(".loescheChecklistToDo"))  === null)
    {
        //console.log("keinLoeschvorgang");
        return;
    }else
    {
        //console.log("loesche Checklist");
        if(event.target.closest(".checklistVisit"))
        {           
            event.target.closest(".checklistVisit").remove();

            const checklistVisitsContent = checkVisitContent.querySelectorAll(".checklistVisit");
            const checklistVisitsDoneInner= checkVisitDoneInner.querySelectorAll(".checklistVisit");

            checklistVisitsContent.forEach(vergebeChecklistVisitReihenfolge);                                
            checklistVisitsDoneInner.forEach(vergebeChecklistVisitReihenfolge); 

            steuereCheckVisitButton ();

            speichereAlleChecklistVisits();
        }

        else if (event.target.closest(".checklistToDo"))
        {
            event.target.closest(".checklistToDo").remove();

            const checklistToDosContent = checkToDoContent.querySelectorAll(".checklistToDo");
            const checklistToDosDoneInner= checkToDoDoneInner.querySelectorAll(".checklistToDo");

            checklistToDosContent.forEach(vergebeChecklistToDoReihenfolge);                                
            checklistToDosDoneInner.forEach(vergebeChecklistToDoReihenfolge); 

            steuereCheckToDoButton ();

            speichereAlleChecklistToDos();
        }
        //console.log(dataOrderAktuelleChecklist);
    }
}modalChecklist.addEventListener("click", loescheChecklist);

//CHECKLISTBUTTON
//###############

//##### VISIT #####

function steuereCheckVisitButton ()
{
    AnzahlCheckboxVisitDone = checkVisitDoneInner.querySelectorAll(".checkboxVisit").length;

    if(checkVisitDoneInner.querySelectorAll(".checkboxVisit").length === 0)
    {
        document.querySelector("#hideVisitButton").classList.add("ausgeblendet");                       //Button ausblenden 
        hideVisitButtonArrow.innerHTML = "&#709";
        checkVisitDoneContent.classList.add("ausgeblendet");

        checkVisitDoneContent.style.height = "";
        checkVisitDoneContent.style.maxHeight = "";

        hideVisitButtonNumber.innerHTML = AnzahlCheckboxVisitDone;
        //console.log(AnzahlCheckboxVisitDone);

        if(checkVisitDoneInner.querySelector(".checkboxVisit") === null)
        {
            checkVisitDoneInner.classList.add("ausgeblendet");                                          //Padding entfernen
            //console.log("Keine Checkbox in Hidden");
        }            
    }else
    {
        AnzahlCheckboxVisitDone = checkVisitDoneInner.querySelectorAll(".checkboxVisit").length;
        document.querySelector("#hideVisitButton").classList.remove("ausgeblendet");
        hideVisitButtonNumber.innerHTML = AnzahlCheckboxVisitDone;
        
        //console.log(AnzahlCheckboxVisitDone);

        if(checkVisitDoneContent.classList.contains("ausgeblendet") !== true)
        {
            checkVisitDoneInner.classList.remove("ausgeblendet");
            checkVisitDoneContent.style.maxHeight = checkVisitDoneContent.scrollHeight + "px";
        }else 
        {
            checkVisitDoneContent.style.maxHeight = "0px";
        }
    }
}

//##### TODO #####

function steuereCheckToDoButton ()
{
    AnzahlCheckboxToDoDone = checkToDoDoneInner.querySelectorAll(".checkboxToDo").length;

    if(checkToDoDoneInner.querySelectorAll(".checkboxToDo").length === 0)
    {
        document.querySelector("#hideToDoButton").classList.add("ausgeblendet");                       //Button ausblenden 
        hideToDoButtonArrow.innerHTML = "&#709";
        checkToDoDoneContent.classList.add("ausgeblendet");

        checkToDoDoneContent.style.height = "";
        checkToDoDoneContent.style.maxHeight = "";

        hideToDoButtonNumber.innerHTML = AnzahlCheckboxToDoDone;
        //console.log(AnzahlCheckboxVisitDone);

        if(checkToDoDoneInner.querySelector(".checkboxVisit") === null)
        {
            checkToDoDoneInner.classList.add("ausgeblendet");                                          //Padding entfernen
            //console.log("Keine Checkbox in Hidden");
        }            
    }else
    {
        AnzahlCheckboxToDoDone = checkToDoDoneInner.querySelectorAll(".checkboxToDo").length;
        document.querySelector("#hideToDoButton").classList.remove("ausgeblendet");
        hideToDoButtonNumber.innerHTML = AnzahlCheckboxToDoDone;
        
        //console.log(AnzahlCheckboxVisitDone);

        if(checkToDoDoneContent.classList.contains("ausgeblendet") !== true)
        {
            checkToDoDoneInner.classList.remove("ausgeblendet");
            checkToDoDoneContent.style.maxHeight = checkToDoDoneContent.scrollHeight + "px";
        }else 
        {
            checkToDoDoneContent.style.maxHeight = "0px";
        }
    }
}

//AUSGEBLENDETER BEREICH AUF- UND ZUKLAPPEN
//#########################################

//##### VISIT #####

document.querySelector(".checkVisitDoneContent").classList.add("ausgeblendet");

const hideVisitButtonArrow = document.querySelector("#hideVisitButtonArrow");
hideVisitButtonArrow.innerHTML = "&#709";

function openCloseHideVisitSection ()
{
    checkVisitDoneContent.classList.add("aktiviereTransitionHidden");
    checkVisitDoneContent.classList.toggle("ausgeblendet");                                      //wechselt zwischen hinzufügen und löschen von "auseblendet"  
    

    if(checkVisitDoneContent.classList.contains("ausgeblendet") === true)
    {
        checkVisitDoneContent.style.maxHeight = "0px";
        hideVisitButtonArrow.innerHTML = "&#709";
    }else
    {
         if(checkVisitDoneInner.querySelector(".checkboxVisit") === null)
        {
            document.querySelector(".checkVisitDoneInner").classList.add("ausgeblendet");
            //console.log("Keine Checkbox in Hidden");
        }else
        {
            document.querySelector(".checkVisitDoneInner").classList.remove("ausgeblendet");
        }
        checkVisitDoneContent.style.maxHeight = checkVisitDoneContent.scrollHeight + "px";
        hideVisitButtonArrow.innerHTML = "&#708 ";

        function transitionEnfernen()
        {
            checkVisitDoneContent.classList.remove("aktiviereTransitionHidden");
        }checkVisitDoneContent.addEventListener("transitionend", transitionEnfernen, {once: true});
    }
    
    //console.log(checkVisitDoneContent.scrollHeight);
    
}hideVisitButton.addEventListener("click", openCloseHideVisitSection);


//##### TODO #####

document.querySelector(".checkToDoDoneContent").classList.add("ausgeblendet");

const hideToDoButtonArrow = document.querySelector("#hideToDoButtonArrow");
hideToDoButtonArrow.innerHTML = "&#709";

function openCloseHideToDoSection ()
{
    checkToDoDoneContent.classList.add("aktiviereTransitionHidden");
    checkToDoDoneContent.classList.toggle("ausgeblendet");                                      //wechselt zwischen hinzufügen und löschen von "auseblendet"  
    

    if(checkToDoDoneContent.classList.contains("ausgeblendet") === true)
    {
        checkToDoDoneContent.style.maxHeight = "0px";
        hideToDoButtonArrow.innerHTML = "&#709";
    }else
    {
         if(checkToDoDoneInner.querySelector(".checkboxToDo") === null)
        {
            document.querySelector(".checkToDoDoneInner").classList.add("ausgeblendet");
            //console.log("Keine Checkbox in Hidden");
        }else
        {
            document.querySelector(".checkToDoDoneInner").classList.remove("ausgeblendet");
        }
        checkToDoDoneContent.style.maxHeight = checkToDoDoneContent.scrollHeight + "px";
        hideToDoButtonArrow.innerHTML = "&#708 ";

        function transitionEnfernen()
        {
            checkToDoDoneContent.classList.remove("aktiviereTransitionHidden");
        }checkToDoDoneContent.addEventListener("transitionend", transitionEnfernen, {once: true});
    }
    
    //console.log(checkVisitDoneContent.scrollHeight);
    
}hideToDoButton.addEventListener("click", openCloseHideToDoSection);


// ########## TO-DO ###########


//Nach Löschen von Task Titel ohne Reload wird kein Platzhalter gesetzt. Erst nach gesondertem Reload
//Wenn auf Link in Task geklickt, soll der Focus im Modal direkt auf den Link sein und kein weiterer Klick notwendig
//Timer immer granularer, je näher Event kommt. Ggf. Zahl groß, Einheit darunter kleiner
//Hinweis, wenn Location, Date, Link oder sonstiges einen Eintrag hat, ohne, dass der Titel angegeben wurde.
//Filter-/Ansichtslogik für Tasks einrichten ==> abeschlossen, nahe Zukunft, Termin eingetragen, ggf. ohne Termin/weitere sinnvolle Zusätze



// ############ ERLEDIGT ###############

//Reihenfolge beim Checken von Checklisten verändert sich je nach Reihenfolge des An- und Abhakens. Bei Reload Poition der Einträge wird wieder in die alte Reihenfolge gebracht
//Neue Tasks durch Nutzer hinzufügen
//Checkliste animiert auf und zuklappen. Aktuell mittels css Notlösung gemacht.
//Markieren des Task-Titels über den Titel hinaus auf den Task, soll nicht das Modal öffenen
//wenn Datum im modal gelöscht wird, verschwindet es inklusive svg auf dem Task ==> beheben.
//Bei Datum keine Buchstaben zulassen oder sogar kalender anzeigen lassen
//Modalinhalt in allen Tasks gleich
//Metadaten hinzufügen


//######### Beispielfunktion ###########
/* 

let Hallo = "Hallo";
function Name (Udo)  
{
    console.log(Udo);
};

Name (Hallo);





//const iChecklist = Array.from(checkboxVisits).indexOf(checkboxVisit);

*/
