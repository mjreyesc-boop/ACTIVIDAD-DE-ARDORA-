//Creado con Ardora - www.webardora.net
//bajo licencia Attribution-NonCommercial-NoDerivatives 4.0 International (CC BY-NC-ND 4.0)
//para otros usos contacte con el autor
var timeAct=360; timeIni=360; timeBon=0;
var successes=0; successesMax=6; attempts=0; attemptsMax=1;
var score=0; scoreMax=6; scoreInc=1; scoreDec=1
var typeGame=0;
var tiTime=false;
var tiTimeType=2;
var tiButtonTime=true;
var textButtonTime="Comenzar";
var tiSuccesses=true;
var tiAttempts=false;
var tiScore=true;
var startTime;
var colorBack="#FFFFFF"; colorButton="#FF0000"; colorText="#000000"; colorSele="#00FF00";
var goURLNext=false; goURLRepeat=false;tiAval=false;
var scoOk=0; scoWrong=0; scoOkDo=0; scoWrongDo=0; scoMessage=""; scoPtos=10;
var fMenssage="Verdana, Geneva, sans-serif";
var fActi="Verdana, Geneva, sans-serif";
var fPreg="Verdana, Geneva, sans-serif";
var fEnun="'Times New Roman', Times, serif";
var timeOnMessage=5; messageOk="BIEN HECHO "; messageTime="";messageError="INTENTA DENUEVO ";messageErrorG="INTENTA DENUEVO "; messageAttempts=""; isShowMessage=false;
var urlOk=""; urlTime=""; urlError=""; urlAttempts="";
var goURLOk="_blank"; goURLTime="_blank"; goURLAttempts="_blank"; goURLError="_blank"; 
borderOk="#008000"; borderTime="#FF0000";borderError="#FF0000"; borderAttempts="#FF0000";
var actMaxWidth="1000"; actMaxHeight="";indexQ=0;dirMedia="RELACIONAR_SONIDOS_resources/media/";
var quest=[["¿ QUE ANIMAL HACE ESTE SONIDO?","X",""],["¿ QUE ANIMAL HACE ESTE SONIDO?","X",""],["¿ QUE ANIMAL HACE ESTE SONIDO?","X",""],["¿ QUE ANIMAL HACE ESTE SONIDO?","X",""],["¿ QUE ANIMAL HACE ESTE SONIDO?","X",""],["¿ QUE ANIMAL HACE ESTE SONIDO?","X",""]];
var altQuest=["","","","","",""];
var media=[["MQ==","R0FMTElOQQ==","0_00eff82b-47e3-438d-8a7e-47bb531ffa01-removebg-preview.png",""],["Mg==","UEVSUk8=","0_happy-golden-retriever-dog-sits-260nw-2678987253-removebg-preview.png",""],["Mw==","VkFDQQ==","0_75e43a88-2423-4177-a829-421fcc20e17d-removebg-preview.png",""],["NA==","Q0VSRE8=","0_images-removebg-preview.png",""],["NQ==","T1ZFSkE=","0_7dab4f45-f17b-4101-b4b9-5d68939a273f-removebg-preview.png",""],["Ng==","Q0FCQUxMTw==","0_c0a0150c-f9be-495a-b9f7-f118c5b33131-removebg-preview.png",""]];
var alt=["","","","","",""];
var dat=[["Mw==","MQ==","MA==","MQ==","MQ==","MA=="],["Mw==","Mg==","MA==","MQ==","MQ==","MA=="],["Mw==","Mw==","MQ==","MQ==","MQ==","MA=="],["Mw==","NA==","MA==","MQ==","MQ==","MA=="],["Mw==","NQ==","MA==","MQ==","MQ==","MA=="],["Mw==","Ng==","MA==","MQ==","MQ==","MA=="],["NA==","MQ==","MA==","MQ==","MQ==","MA=="],["NA==","Mg==","MA==","MQ==","MQ==","MA=="],["NA==","Mw==","MA==","MQ==","MQ==","MA=="],["NA==","NA==","MQ==","MQ==","MQ==","MA=="],["NA==","NQ==","MA==","MQ==","MQ==","MA=="],["NA==","Ng==","MA==","MQ==","MQ==","MA=="],["NQ==","MQ==","MA==","MQ==","MQ==","MA=="],["NQ==","Mg==","MA==","MQ==","MQ==","MA=="],["NQ==","Mw==","MA==","MQ==","MQ==","MA=="],["NQ==","NA==","MA==","MQ==","MQ==","MA=="],["NQ==","NQ==","MQ==","MQ==","MQ==","MA=="],["NQ==","Ng==","MA==","MQ==","MQ==","MA=="],["Ng==","MQ==","MA==","MQ==","MQ==","MA=="],["Ng==","Mg==","MA==","MQ==","MQ==","MA=="],["Ng==","Mw==","MA==","MQ==","MQ==","MA=="],["Ng==","NA==","MA==","MQ==","MQ==","MA=="],["Ng==","NQ==","MA==","MQ==","MQ==","MA=="],["Ng==","Ng==","MQ==","MQ==","MQ==","MA=="],["Mg==","MQ==","MQ==","MQ==","MQ==","MA=="],["Mg==","Mg==","MA==","MQ==","MQ==","MA=="],["Mg==","Mw==","MA==","MQ==","MQ==","MA=="],["Mg==","NA==","MA==","MQ==","MQ==","MA=="],["Mg==","NQ==","MA==","MQ==","MQ==","MA=="],["Mg==","Ng==","MA==","MQ==","MQ==","MA=="],["MQ==","MQ==","MA==","MQ==","MQ==","MA=="],["MQ==","Mg==","MQ==","MQ==","MQ==","MA=="],["MQ==","Mw==","MA==","MQ==","MQ==","MA=="],["MQ==","NA==","MA==","MQ==","MQ==","MA=="],["MQ==","NQ==","MA==","MQ==","MQ==","MA=="],["MQ==","Ng==","MA==","MQ==","MQ==","MA=="]];
var actualBoard=[];actualState=[];indexGame=1;tiAudio=false;
var wordsGame="UkVMQUNJT05BUl9TT05JRE9T"; wordsStr = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
function giveZindex(typeElement){var valueZindex=0; capas=document.getElementsByTagName(typeElement);
for (i=0;i<capas.length;i++){if (parseInt($(capas[i]).css("z-index"),10)>valueZindex){valueZindex=parseInt($(capas[i]).css("z-index"),10);}}return valueZindex;}
var actorder=[1,2,3,4,5,6];var in_act=0;
var imaW=["0","0","0","0","0","0","0","0","0","0","0","0","0","0","0","0","0","0","0","0","0","0","0","0","0"];
var imaH=["0","0","0","0","0","0","0","0","0","0","0","0","0","0","0","0","0","0","0","0","0","0","0","0","0"];
var info=["","","","","","","","","","","","","","","","","","","","","","","","",""];
