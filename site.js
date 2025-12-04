var lepId;
var cleartimerad;
var isItMobile = 0x0;
if (window.location.href.includes("m=1")) {
  isItMobile = 0x1;
}
$(document).ready(function () {
  $("ul.ul-server-position1 li").click(function () {
    $("ul.ul-server-position1 li").removeClass("videoselect");
    $(this).toggleClass("videoselect");
  });
});
var announceCheck = 0x1;
var QualityPH = "all";
var QualityPHCheck = 0x0;
var QualityPHCheck = 0x0;
var ScreenMode = "allowfullscreen=''";
function avaliabeQuality() {
  try {
    var _0x3ddfaa;
    for (var _0x1d330e = 0x1; _0x1d330e < document.getElementsByClassName("allQA").length; _0x1d330e++) {
      document.getElementsByClassName("allQA")[_0x1d330e].setAttribute('style', "display:none");
    }
    for (var _0x1de5b4 = 0x0; _0x1de5b4 < document.getElementById('normal').getElementsByTagName('li').length; _0x1de5b4++) {
      _0x3ddfaa = document.getElementById("normal").getElementsByTagName('li')[_0x1de5b4].getAttribute("quality-data");
      if ("vid4upd" != document.getElementById('normal').getElementsByTagName('li')[_0x1de5b4].getAttribute("type")) {
        if ('FHD' == _0x3ddfaa) {
          document.getElementsByClassName("FHDQ")[0x0].setAttribute("style", '');
        } else if ('HD' == _0x3ddfaa) {
          document.getElementsByClassName('HDQ')[0x0].setAttribute("style", '');
        } else if ('SD' == _0x3ddfaa) {
          document.getElementsByClassName("SDQ")[0x0].setAttribute("style", '');
        } else if ('LD' == _0x3ddfaa) {
          document.getElementsByClassName("LDQ")[0x0].setAttribute('style', '');
        }
      }
    }
  } catch (_0x406e94) {}
}
function getQuality(_0x4b4fcf) {
  QualityPH = _0x4b4fcf;
  QualityPHCheck = 0x0;
  try {
    document.getElementsByClassName('activeQ')[0x0].setAttribute("class", document.getElementsByClassName('activeQ')[0x0].getAttribute('class').split(" activeQ")[0x0]);
    document.getElementsByClassName(QualityPH + 'Q')[0x0].setAttribute("class", document.getElementsByClassName(QualityPH + 'Q')[0x0].getAttribute("class") + " activeQ");
    for (var _0x35e13f = 0x0; _0x35e13f < document.getElementById("normal").getElementsByTagName('li').length; _0x35e13f++) {
      if (QualityPH == document.getElementById("normal").getElementsByTagName('li')[_0x35e13f].getAttribute("quality-data")) {
        document.getElementById("normal").getElementsByTagName('li')[_0x35e13f].setAttribute("style", '');
        QualityPHCheck = 0x1;
      } else if ("all" == QualityPH) {
        document.getElementById("normal").getElementsByTagName('li')[_0x35e13f].setAttribute('style', '');
        QualityPHCheck = 0x1;
      } else {
        document.getElementById('normal').getElementsByTagName('li')[_0x35e13f].setAttribute("style", "display:none");
      }
    }
    if (0x0 == QualityPHCheck) {
      document.getElementsByClassName("warrninng")[0x0].innerHTML = "<div style='background:#FEE440;padding:0.5em;width: max-content;color: black;border-radius: 5px;display: inline-table;'>Ø¹Ø°Ø±Ø§&#1611;: </div> Ø¬ÙˆØ¯Ø© Ø§Ù„Ù€<div style='background:#333;padding:0.5em;width: max-content;color: white;border-radius: 5px;display: inline-table;'>" + QualityPH + "</div> ØºÙŠØ± Ù…ØªÙˆÙØ±Ø© Ù„Ù‡Ø°Ù‡ Ø§Ù„Ø­Ù„Ù‚Ø© ";
      document.getElementsByClassName("warrninng")[0x0].setAttribute('class', "warrninng blue");
      setTimeout(function () {
        document.getElementsByClassName("warrninng")[0x0].setAttribute("class", "warrninng");
      }, 0x1388);
      getQuality("all");
    }
  } catch (_0x36b4f5) {
    document.getElementsByClassName("allQ")[0x0].setAttribute("class", "allQA allQ activeQ");
    getQuality("all");
  }
}
function addCorrectid() {
  for (var _0x1168b8 = 0x0; _0x1168b8 < document.getElementById("EpList1").getElementsByClassName("CSB").length; _0x1168b8++) {
    document.getElementById('EpList1').getElementsByClassName("CSB")[_0x1168b8].setAttribute('id', "IDSB" + (_0x1168b8 + 0x1));
  }
}
if (document.getElementById("EpList1")) {
  addCorrectid();
}
try {
  if (document.getElementById("Alpha")) {
    document.getElementById("normal").setAttribute('id', '');
  }
} catch (_0x17f84f) {}
var nepCount = 0x1;
function nEp() {
  if (++nepCount < document.getElementsByClassName('CSB').length) {
    document.getElementsByClassName("NextEp")[0x0].setAttribute('id', "IDSB" + nepCount);
    if (0x1 == checkfullscreem) {
      if (0x0 == checkbutto) {
        if (0x0 == isItMobile) {
          document.getElementById("lightsVideo").getElementsByClassName('CSB')[0x0].setAttribute("style", "position: absolute;height: 66%;left: 0;top: 10%;z-index: 9;border: 0;width: 12%;background-color: #333;border-radius: 0.4em;text-align: center;color: white;font-size: 109%;padding-top: 17%;");
        }
      } else if (0x0 == checkfullscreem && '1' == playeActive) {
        document.getElementById("lightsVideo").getElementsByClassName("CSB")[0x0].setAttribute('style', "position: absolute;height: 66%;left: 0;top: 10%;z-index: 9;border: 0;width: 12%;background-color: #333;border-radius: 0.4em;text-align: center;color: white;font-size: 109%;padding-top: 17%;opacity: 1;");
      }
    }
  } else {
    document.getElementById("lightsVideo").getElementsByClassName("CSB")[0x0].setAttribute("style", "display:none;");
    document.getElementById('lightsVideo').getElementsByClassName("CSB")[0x0].setAttribute("class", "CSB NextEp");
  }
}
function antiAdBlock() {}
var selectedServer = '';
var selectedServerQ = '';
var selectedServerS = '';
var selectedServerim = 0x0;
function startFServer() {
  try {
    function _0x4f9872() {
      if (document.getElementById('normal').getElementsByClassName('ok').length > 0x0) {
        document.getElementsByClassName("divv2_1")[0x0].innerHTML = "<iframe style=\"display: block;\" " + ScreenMode + " class='newFrame' frameborder='0'  name='FRAME1' scrolling='no' src='https://www.ok.ru/videoembed/" + document.getElementById("normal").getElementsByClassName('ok')[0x0].getAttribute("data") + "'></iframe>";
        document.getElementById("normal").getElementsByClassName('ok')[0x0].setAttribute("class", document.getElementById("normal").getElementsByClassName('ok')[0x0].getAttribute("class") + " videoselect");
      } else if (document.getElementById('normal').getElementsByClassName('Ok').length > 0x0) {
        document.getElementsByClassName("divv2_1")[0x0].innerHTML = "<iframe style=\"display: block;\" " + ScreenMode + " class='newFrame' frameborder='0'  name='FRAME1' scrolling='no' src='https://www.ok.ru/videoembed/" + document.getElementById('normal').getElementsByClassName('Ok')[0x0].getAttribute("data") + "'></iframe>";
        document.getElementById('normal').getElementsByClassName('Ok')[0x0].setAttribute("class", document.getElementById("normal").getElementsByClassName('Ok')[0x0].getAttribute("class") + " videoselect");
      } else if (document.getElementById('normal').getElementsByClassName("drive").length > 0x0) {
        if (document.getElementById("normal").getElementsByClassName('drive')[0x0].getAttribute('data').includes("/preview")) {
          document.getElementsByClassName('divv2_1')[0x0].innerHTML = "<iframe style=\"display: block;\" " + ScreenMode + " class='newFrame' frameborder='0'  name='FRAME1' scrolling='no' src='https://drive.google.com/file/d/" + document.getElementById("normal").getElementsByClassName("drive")[0x0].getAttribute("data").split('/p')[0x0] + "/preview'></iframe>";
        } else {
          document.getElementsByClassName('divv2_1')[0x0].innerHTML = "<iframe style=\"display: block;\" " + ScreenMode + " class='newFrame' frameborder='0'  name='FRAME1' scrolling='no' src='https://drive.google.com/file/d/" + document.getElementById("normal").getElementsByClassName("drive")[0x0].getAttribute('data') + "/preview'></iframe>";
        }
        document.getElementById("normal").getElementsByClassName("drive")[0x0].setAttribute("class", document.getElementById("normal").getElementsByClassName("drive")[0x0].getAttribute("class") + " videoselect");
      } else if (document.getElementById("normal").getElementsByClassName('fembed').length > 0x0) {
        document.getElementsByClassName("divv2_1")[0x0].innerHTML = "<iframe style=\"display: block;\" " + ScreenMode + " class='newFrame' frameborder='0'  name='FRAME1' scrolling='no' src='https://www.fembed.com/v/" + document.getElementById("normal").getElementsByClassName("fembed")[0x0].getAttribute("data") + "'></iframe>";
        document.getElementById('normal').getElementsByClassName("fembed")[0x0].setAttribute("class", document.getElementById("normal").getElementsByClassName('fembed')[0x0].getAttribute("class") + " videoselect");
      } else if (document.getElementById('normal').getElementsByClassName('vid4up').length > 0x0) {
        document.getElementsByClassName("divv2_1")[0x0].innerHTML = "<iframe sandbox='allow-top-navigation allow-scripts allow-forms allow-same-origin' style=\"display: block;\" " + ScreenMode + " class='newFrame' frameborder='0'  name='FRAME1' scrolling='no' src='https://cdn2.vid4up.xyz/embedvideo/" + document.getElementById("normal").getElementsByClassName('vid4up')[0x0].getAttribute("data") + "'></iframe>";
        document.getElementById("normal").getElementsByClassName("vid4up")[0x0].setAttribute("class", document.getElementById("normal").getElementsByClassName('vid4up')[0x0].getAttribute("class") + " videoselect");
      } else if (document.getElementById("normal").getElementsByClassName("4shared").length > 0x0) {
        document.getElementsByClassName("divv2_1")[0x0].innerHTML = "<iframe style=\"display: block;\" " + ScreenMode + " class='newFrame' frameborder='0'  name='FRAME1' scrolling='no' src='https://www.4shared.com/web/embed/file/" + document.getElementById("normal").getElementsByClassName("4shared")[0x0].getAttribute('data') + "'></iframe>";
        document.getElementById("normal").getElementsByClassName('4shared')[0x0].setAttribute("class", document.getElementById('normal').getElementsByClassName('4shared')[0x0].getAttribute("class") + " videoselect");
      } else if (document.getElementById("normal").getElementsByClassName('mega').length > 0x0) {
        document.getElementsByClassName("divv2_1")[0x0].innerHTML = "<iframe style=\"display: block;\" " + ScreenMode + " class='newFrame' frameborder='0'  name='FRAME1' scrolling='no' src='https://mega.nz/embed/" + document.getElementById("normal").getElementsByClassName("mega")[0x0].getAttribute("data") + "'></iframe>";
        document.getElementById("normal").getElementsByClassName("mega")[0x0].setAttribute("class", document.getElementById("normal").getElementsByClassName("mega")[0x0].getAttribute("class") + " videoselect");
      } else if (document.getElementById("normal").getElementsByClassName("animeup").length > 0x0) {
        document.getElementsByClassName("divv2_1")[0x0].innerHTML = "<iframe sandbox=\"allow-top-navigation allow-scripts allow-forms allow-same-origin\" style=\"display: block;\" " + ScreenMode + " class='newFrame' frameborder='0'  name='FRAME1' scrolling='no' src='https://www.anime4up.net/player/" + document.getElementById("normal").getElementsByClassName("animeup")[0x0].getAttribute("data") + "'></iframe>";
        document.getElementById("normal").getElementsByClassName("animeup")[0x0].setAttribute('class', document.getElementById("normal").getElementsByClassName('animeup')[0x0].getAttribute("class") + " videoselect");
      } else if (document.getElementById("normal").getElementsByClassName("mp4upload").length > 0x0) {
        if (0x1 == firfoxCheck) {
          document.getElementsByClassName("divv2_1")[0x0].innerHTML = "<iframe sandbox=\"allow-top-navigation allow-scripts allow-forms\" style=\"display: block;\" " + ScreenMode + " class='newFrame' frameborder='0'  name='FRAME1' scrolling='no' src='https://www.mp4upload.com/embed-" + document.getElementById('normal').getElementsByClassName('mp4upload')[0x0].getAttribute("data") + ".html'></iframe>";
        } else {
          document.getElementsByClassName('divv2_1')[0x0].innerHTML = "<div class=\"announce\"><div class=\"textP\">Ù†Ø¹ØªØ°Ø± Ù…Ù†Ùƒ Ø¹Ù„ÙŠ Ù‡Ø°Ù‡ Ø§Ù„Ø£Ø¹Ù„Ø§Ù†Ø§Øª Ø§Ù„Ù…Ø²Ø¹Ø¬Ø© Ùˆ Ù†Ø±Ø¬ÙˆØ§ Ø§Ù† ØªØ¹Ù„Ù… Ø§Ù†Ù†Ø§ Ù„Ø§ Ù†ØªØ­ÙƒÙ… Ø¨Ù‡Ø§ Ùˆ Ù„ÙƒÙ† Ù…ØªØµÙØ­ FireFox ÙŠØ­Ø¬Ø¨ Ù‡Ø°Ù‡ Ø§Ù„Ø§Ø¹Ù„Ø§Ù†Ø§Øª</div><div onclick=\"closeX()\" class=\"closeX\">X</div></div>";
          document.getElementsByClassName("divv2_1")[0x0].innerHTML += "<iframe style=\"display: block;\" " + ScreenMode + " class='newFrame' frameborder='0'  name='FRAME1' scrolling='no' src='https://www.mp4upload.com/embed-" + document.getElementById("normal").getElementsByClassName("mp4upload")[0x0].getAttribute("data") + ".html'></iframe><a target='_blank' href='https://www.mp4upload.com/" + document.getElementById('normal').getElementsByClassName("mp4upload")[0x0].getAttribute('data') + "'><div class=\"blockCheeters\"></div></a>";
        }
        document.getElementById("normal").getElementsByClassName("mp4upload")[0x0].setAttribute("class", document.getElementById("normal").getElementsByClassName("mp4upload")[0x0].getAttribute("class") + " videoselect");
      } else if (document.getElementById('normal').getElementsByClassName("dood").length > 0x0) {
        document.getElementsByClassName("divv2_1")[0x0].innerHTML = "<div class=\"announce\"><div class=\"textP\">Ù†Ø¹ØªØ°Ø± Ø¹Ù„ÙŠ Ù‡Ø°Ù‡ Ø§Ù„Ø§Ø¹Ù„Ø§Ù†Ø§Øª Ø§Ù„Ù…Ø²Ø¹Ø¬Ø© ÙÙ‡ÙŠ Ù…Ù† Ù‡Ø°Ø§ Ø§Ù„Ø³ÙŠØ±ÙØ± Ùˆ Ù„Ø§ ÙŠÙ…ÙƒÙ†Ù†Ø§ Ø§Ù„ØªØ­ÙƒÙ… Ø¨Ù‡Ø§</div><div onclick=\"closeX()\" class=\"closeX\">X</div></div>";
        document.getElementsByClassName("divv2_1")[0x0].innerHTML += "<iframe style=\"display: block;\" " + ScreenMode + " class='newFrame' frameborder='0'  name='FRAME1' scrolling='no' src='https://dood.so/e/" + document.getElementById('normal').getElementsByClassName("dood")[0x0].getAttribute("data") + "'></iframe>";
        document.getElementById("normal").getElementsByClassName("dood")[0x0].setAttribute("class", document.getElementById("normal").getElementsByClassName("dood")[0x0].getAttribute("class") + " videoselect");
      } else if (document.getElementById("normal").getElementsByClassName("doodstream").length > 0x0) {
        document.getElementsByClassName("divv2_1")[0x0].innerHTML = "<div class=\"announce\"><div class=\"textP\">Ù†Ø¹ØªØ°Ø± Ø¹Ù„ÙŠ Ù‡Ø°Ù‡ Ø§Ù„Ø§Ø¹Ù„Ø§Ù†Ø§Øª Ø§Ù„Ù…Ø²Ø¹Ø¬Ø© ÙÙ‡ÙŠ Ù…Ù† Ù‡Ø°Ø§ Ø§Ù„Ø³ÙŠØ±ÙØ± Ùˆ Ù„Ø§ ÙŠÙ…ÙƒÙ†Ù†Ø§ Ø§Ù„ØªØ­ÙƒÙ… Ø¨Ù‡Ø§</div><div onclick=\"closeX()\" class=\"closeX\">X</div></div>";
        document.getElementsByClassName("divv2_1")[0x0].innerHTML += "<iframe style=\"display: block;\" " + ScreenMode + " class='newFrame' frameborder='0'  name='FRAME1' scrolling='no' src='https://dood.so/e/" + document.getElementById("normal").getElementsByClassName("doodstream")[0x0].getAttribute("data") + "'></iframe>";
        document.getElementById("normal").getElementsByClassName("doodstream")[0x0].setAttribute('class', document.getElementById("normal").getElementsByClassName('doodstream')[0x0].getAttribute("class") + " videoselect");
      }
    }
    selectedServer = localStorage.getItem("selectedServer");
    selectedServerQ = localStorage.getItem("selectedServerQ");
    selectedServerS = localStorage.getItem("selectedServerS");
    if ('' == selectedServer) {
      _0x4f9872();
    } else {
      for (var _0x2eb207 = 0x0; _0x2eb207 < document.getElementById("normal").getElementsByClassName(selectedServer).length; _0x2eb207++) {
        if (document.getElementById("normal").getElementsByClassName(selectedServer)[_0x2eb207].getAttribute("quality-data") == selectedServerQ && document.getElementById('normal').getElementsByClassName(selectedServer)[_0x2eb207].getAttribute('source') == selectedServerS) {
          selectedServerim = _0x2eb207;
          break;
        }
        selectedServerim = 0x0;
      }
      if (0x0 == selectedServerim) {
        for (var _0x2eb207 = 0x0; _0x2eb207 < document.getElementById("normal").getElementsByClassName(selectedServer).length; _0x2eb207++) {
          if (document.getElementById("normal").getElementsByClassName(selectedServer)[_0x2eb207].getAttribute('quality-data') == selectedServerQ) {
            selectedServerim = _0x2eb207;
            break;
          }
          selectedServerim = 0x0;
        }
      }
      if (document.getElementById("normal").getElementsByClassName('ok').length > 0x0 && document.getElementById("normal").getElementsByClassName('ok')[0x0].getAttribute("type") == selectedServer) {
        document.getElementsByClassName("divv2_1")[0x0].innerHTML = "<iframe style=\"display: block;\" " + ScreenMode + " class='newFrame' frameborder='0'  name='FRAME1' scrolling='no' src='https://www.ok.ru/videoembed/" + document.getElementById("normal").getElementsByClassName('ok')[selectedServerim].getAttribute('data') + "'></iframe>";
        document.getElementById("normal").getElementsByClassName('ok')[selectedServerim].setAttribute('class', document.getElementById("normal").getElementsByClassName('ok')[0x0].getAttribute("class") + " videoselect");
      } else if (document.getElementById("normal").getElementsByClassName('Ok').length > 0x0 && document.getElementById("normal").getElementsByClassName('Ok')[0x0].getAttribute("type") == selectedServer) {
        document.getElementsByClassName("divv2_1")[0x0].innerHTML = "<iframe style=\"display: block;\" " + ScreenMode + " class='newFrame' frameborder='0'  name='FRAME1' scrolling='no' src='https://www.ok.ru/videoembed/" + document.getElementById('normal').getElementsByClassName('Ok')[selectedServerim].getAttribute("data") + "'></iframe>";
        document.getElementById("normal").getElementsByClassName('Ok')[selectedServerim].setAttribute("class", document.getElementById('normal').getElementsByClassName('Ok')[0x0].getAttribute("class") + " videoselect");
      } else if (document.getElementById("normal").getElementsByClassName("drive").length > 0x0 && document.getElementById("normal").getElementsByClassName('drive')[0x0].getAttribute("type") == selectedServer) {
        if (document.getElementById("normal").getElementsByClassName("drive")[0x0].getAttribute("data").includes("/preview")) {
          document.getElementsByClassName("divv2_1")[0x0].innerHTML = "<iframe style=\"display: block;\" " + ScreenMode + " class='newFrame' frameborder='0'  name='FRAME1' scrolling='no' src='https://drive.google.com/file/d/" + document.getElementById("normal").getElementsByClassName('drive')[selectedServerim].getAttribute("data").split('/p')[0x0] + "/preview'></iframe>";
        } else {
          document.getElementsByClassName("divv2_1")[0x0].innerHTML = "<iframe style=\"display: block;\" " + ScreenMode + " class='newFrame' frameborder='0'  name='FRAME1' scrolling='no' src='https://drive.google.com/file/d/" + document.getElementById("normal").getElementsByClassName("drive")[selectedServerim].getAttribute("data") + "/preview'></iframe>";
        }
        document.getElementById("normal").getElementsByClassName("drive")[selectedServerim].setAttribute('class', document.getElementById("normal").getElementsByClassName("drive")[0x0].getAttribute("class") + " videoselect");
      } else if (document.getElementById("normal").getElementsByClassName('fembed').length > 0x0 && document.getElementById("normal").getElementsByClassName("fembed")[0x0].getAttribute('type') == selectedServer) {
        document.getElementsByClassName("divv2_1")[0x0].innerHTML = "<iframe style=\"display: block;\" " + ScreenMode + " class='newFrame' frameborder='0'  name='FRAME1' scrolling='no' src='https://www.fembed.com/v/" + document.getElementById("normal").getElementsByClassName("fembed")[selectedServerim].getAttribute('data') + "'></iframe>";
        document.getElementById("normal").getElementsByClassName("fembed")[selectedServerim].setAttribute("class", document.getElementById("normal").getElementsByClassName("fembed")[0x0].getAttribute('class') + " videoselect");
      } else if (document.getElementById("normal").getElementsByClassName("vid4up").length > 0x0 && document.getElementById("normal").getElementsByClassName("vid4up")[0x0].getAttribute("type") == selectedServer) {
        document.getElementsByClassName("divv2_1")[0x0].innerHTML = "<iframe sandbox='allow-top-navigation allow-scripts allow-forms allow-same-origin' style=\"display: block;\" " + ScreenMode + " class='newFrame' frameborder='0'  name='FRAME1' scrolling='no' src='https://cdn2.vid4up.xyz/embedvideo/" + document.getElementById("normal").getElementsByClassName("vid4up")[selectedServerim].getAttribute("data") + "'></iframe>";
        document.getElementById("normal").getElementsByClassName('vid4up')[selectedServerim].setAttribute('class', document.getElementById("normal").getElementsByClassName("vid4up")[0x0].getAttribute('class') + " videoselect");
      } else if (document.getElementById("normal").getElementsByClassName("4shared").length > 0x0 && document.getElementById('normal').getElementsByClassName("4shared")[0x0].getAttribute('type') == selectedServer) {
        document.getElementsByClassName('divv2_1')[0x0].innerHTML = "<iframe style=\"display: block;\" " + ScreenMode + " class='newFrame' frameborder='0'  name='FRAME1' scrolling='no' src='https://www.4shared.com/web/embed/file/" + document.getElementById("normal").getElementsByClassName("4shared")[selectedServerim].getAttribute('data') + "'></iframe>";
        document.getElementById("normal").getElementsByClassName("4shared")[selectedServerim].setAttribute("class", document.getElementById("normal").getElementsByClassName("4shared")[0x0].getAttribute("class") + " videoselect");
      } else if (document.getElementById("normal").getElementsByClassName('mega').length > 0x0 && document.getElementById("normal").getElementsByClassName('mega')[0x0].getAttribute("type") == selectedServer) {
        document.getElementsByClassName("divv2_1")[0x0].innerHTML = "<iframe style=\"display: block;\" " + ScreenMode + " class='newFrame' frameborder='0'  name='FRAME1' scrolling='no' src='https://mega.nz/embed/" + document.getElementById("normal").getElementsByClassName('mega')[selectedServerim].getAttribute("data") + "'></iframe>";
        document.getElementById('normal').getElementsByClassName("mega")[selectedServerim].setAttribute("class", document.getElementById("normal").getElementsByClassName('mega')[0x0].getAttribute('class') + " videoselect");
      } else if (document.getElementById('normal').getElementsByClassName("animeup").length > 0x0 && document.getElementById("normal").getElementsByClassName("animeup")[0x0].getAttribute('type') == selectedServer) {
        document.getElementsByClassName("divv2_1")[0x0].innerHTML = "<iframe style=\"display: block;\" " + ScreenMode + " class='newFrame' frameborder='0'  name='FRAME1' sandbox=\"allow-top-navigation allow-scripts allow-forms allow-same-origin\" scrolling='no' src='https://www.anime4up.net/player/" + document.getElementById("normal").getElementsByClassName('animeup')[0x0].getAttribute("data") + "'></iframe>";
        document.getElementById("normal").getElementsByClassName('animeup')[0x0].setAttribute("class", document.getElementById('normal').getElementsByClassName('animeup')[0x0].getAttribute("class") + " videoselect");
      } else if (document.getElementById("normal").getElementsByClassName('mp4upload').length > 0x0 && document.getElementById("normal").getElementsByClassName("mp4upload")[0x0].getAttribute("type") == selectedServer) {
        if (0x1 == firfoxCheck) {
          document.getElementsByClassName("divv2_1")[0x0].innerHTML = "<iframe sandbox=\"allow-top-navigation allow-scripts allow-forms\" style=\"display: block;\" " + ScreenMode + " class='newFrame' frameborder='0'  name='FRAME1' scrolling='no' src='https://www.mp4upload.com/embed-" + document.getElementById("normal").getElementsByClassName("mp4upload")[selectedServerim].getAttribute("data") + ".html'></iframe>";
        } else {
          document.getElementsByClassName('divv2_1')[0x0].innerHTML = "<div class=\"announce\"><div class=\"textP\">Ù†Ø¹ØªØ°Ø± Ù…Ù†Ùƒ Ø¹Ù„ÙŠ Ù‡Ø°Ù‡ Ø§Ù„Ø£Ø¹Ù„Ø§Ù†Ø§Øª Ø§Ù„Ù…Ø²Ø¹Ø¬Ø© Ùˆ Ù†Ø±Ø¬ÙˆØ§ Ø§Ù† ØªØ¹Ù„Ù… Ø§Ù†Ù†Ø§ Ù„Ø§ Ù†ØªØ­ÙƒÙ… Ø¨Ù‡Ø§ Ùˆ Ù„ÙƒÙ† Ù…ØªØµÙØ­ FireFox ÙŠØ­Ø¬Ø¨ Ù‡Ø°Ù‡ Ø§Ù„Ø§Ø¹Ù„Ø§Ù†Ø§Øª</div><div onclick=\"closeX()\" class=\"closeX\">X</div></div>";
          document.getElementsByClassName("divv2_1")[0x0].innerHTML += "<iframe style=\"display: block;\" " + ScreenMode + " class='newFrame' frameborder='0'  name='FRAME1' scrolling='no' src='https://www.mp4upload.com/embed-" + document.getElementById("normal").getElementsByClassName("mp4upload")[selectedServerim].getAttribute("data") + ".html'></iframe><a target='_blank' href='https://www.mp4upload.com/" + document.getElementById('normal').getElementsByClassName('mp4upload')[selectedServerim].getAttribute("data") + "'><div class=\"blockCheeters\"></div></a>";
        }
        document.getElementById('normal').getElementsByClassName('mp4upload')[selectedServerim].setAttribute("class", document.getElementById('normal').getElementsByClassName("mp4upload")[0x0].getAttribute("class") + " videoselect");
      } else if (document.getElementById("normal").getElementsByClassName("dood").length > 0x0 && document.getElementById("normal").getElementsByClassName("dood")[0x0].getAttribute("type") == selectedServer) {
        document.getElementsByClassName("divv2_1")[0x0].innerHTML = "<div class=\"announce\"><div class=\"textP\">Ù†Ø¹ØªØ°Ø± Ø¹Ù„ÙŠ Ù‡Ø°Ù‡ Ø§Ù„Ø§Ø¹Ù„Ø§Ù†Ø§Øª Ø§Ù„Ù…Ø²Ø¹Ø¬Ø© ÙÙ‡ÙŠ Ù…Ù† Ù‡Ø°Ø§ Ø§Ù„Ø³ÙŠØ±ÙØ± Ùˆ Ù„Ø§ ÙŠÙ…ÙƒÙ†Ù†Ø§ Ø§Ù„ØªØ­ÙƒÙ… Ø¨Ù‡Ø§</div><div onclick=\"closeX()\" class=\"closeX\">X</div></div>";
        document.getElementsByClassName("divv2_1")[0x0].innerHTML += "<iframe style=\"display: block;\" " + ScreenMode + " class='newFrame' frameborder='0'  name='FRAME1' scrolling='no' src='https://dood.so/e/" + document.getElementById("normal").getElementsByClassName('dood')[selectedServerim].getAttribute("data") + "'></iframe>";
        document.getElementById("normal").getElementsByClassName('dood')[selectedServerim].setAttribute("class", document.getElementById('normal').getElementsByClassName("dood")[0x0].getAttribute("class") + " videoselect");
      } else if (document.getElementById("normal").getElementsByClassName('doodstream').length > 0x0 && document.getElementById("normal").getElementsByClassName('doodstream')[0x0].getAttribute("type") == selectedServer) {
        document.getElementsByClassName('divv2_1')[0x0].innerHTML = "<div class=\"announce\"><div class=\"textP\">Ù†Ø¹ØªØ°Ø± Ø¹Ù„ÙŠ Ù‡Ø°Ù‡ Ø§Ù„Ø§Ø¹Ù„Ø§Ù†Ø§Øª Ø§Ù„Ù…Ø²Ø¹Ø¬Ø© ÙÙ‡ÙŠ Ù…Ù† Ù‡Ø°Ø§ Ø§Ù„Ø³ÙŠØ±ÙØ± Ùˆ Ù„Ø§ ÙŠÙ…ÙƒÙ†Ù†Ø§ Ø§Ù„ØªØ­ÙƒÙ… Ø¨Ù‡Ø§</div><div onclick=\"closeX()\" class=\"closeX\">X</div></div>";
        document.getElementsByClassName("divv2_1")[0x0].innerHTML += "<iframe style=\"display: block;\" " + ScreenMode + " class='newFrame' frameborder='0'  name='FRAME1' scrolling='no' src='https://dood.so/e/" + document.getElementById("normal").getElementsByClassName('doodstream')[selectedServerim].getAttribute("data") + "'></iframe>";
        document.getElementById('normal').getElementsByClassName("doodstream")[selectedServerim].setAttribute("class", document.getElementById("normal").getElementsByClassName("doodstream")[0x0].getAttribute('class') + " videoselect");
      } else {
        _0x4f9872();
      }
    }
    if (0x1 == checkfullscreem) {
      setFullStyle();
    }
  } catch (_0x3ccbc5) {}
}
if (document.getElementById("Alpha1")) {
  document.getElementsByClassName("arab")[0x0].setAttribute('id', "arabaime");
}
var firfoxCheck = 0x0;
window.onload = function () {
  if (navigator.userAgent.indexOf("Firefox") > 0x0) {
    firfoxCheck = 0x1;
  }
};
var closex = 0x0;
function closeX() {
  announceCheck = 0x0;
  document.getElementsByClassName("announce")[0x0].setAttribute("style", "display: none;");
  closex = 0x1;
}
function addmewsys(_0x32d3e5) {
  var _0x40ac0a = _0x32d3e5 - 0x1;
  document.getElementsByClassName("ul-server-position1")[0x0].innerHTML = '';
  for (var _0xe262e2 = 0x0; _0xe262e2 < r.length; _0xe262e2++) {
    document.getElementsByClassName("ul-server-position1")[0x0].innerHTML += "<li source='sama' quality-data='HD' data='" + document.getElementsByClassName('ul-server-position')[_0xe262e2].getElementsByTagName('li')[_0x40ac0a].getAttribute("data") + "' class='" + document.getElementsByClassName("ul-server-position")[_0xe262e2].getElementsByTagName('li')[_0x40ac0a].getAttribute("type") + "' type='" + document.getElementsByClassName("ul-server-position")[_0xe262e2].getElementsByTagName('li')[_0x40ac0a].getAttribute("type") + "'> " + document.getElementsByClassName("ul-server-position")[_0xe262e2].getElementsByTagName('li')[_0x40ac0a].getAttribute("type").toUpperCase() + "</li>";
  }
}
if (null != document.getElementById("PlayerBody12")) {
  if (document.getElementById("arabaime")) {
    document.getElementsByClassName("divv11")[0x0].setAttribute('id', "normal");
    var t;
    var s;
    var l = 0x1;
  } else {
    n = 0x1;
    document.getElementById("PlayerBody12").setAttribute('style', "display: none");
    document.getElementById('lightsVideo').innerHTML = '';
    document.getElementById("lightsVideo").setAttribute('id', '');
    document.getElementsByClassName("linkd")[0x0].setAttribute("style", "display: none");
    document.getElementsByClassName("linkd")[0x0].setAttribute("class", "linkd2");
    document.getElementsByClassName('linkd2')[0x0].innerHTML = '';
    document.getElementById("Alpha").innerHTML += "<div id='Alpha1'> <div id='PlayerBody12'> <div id='ServerList1'><div class='divv11' id='normal'> <div class='serversss'> <ul class='ul-server-position1'></ul> </div> </div> </div> <div id='PlayerBody11'> <div id='EpList1'> </div> <div id='lightsVideo'> <div class='divv2_1'> </div> </div> </div> </div> <div class='linkd'> <div id='download_icon'> ØªØ­Ù…ÙŠÙ„</div> <ul class='linkul'> </ul> </div> </div>";
    var a;
    var n;
    var r = document.getElementsByClassName("ul-server-position");
    var i = r[0x0].getElementsByTagName('li');
    for (var m = 0x0; m < i.length; m++) {
      document.getElementById("EpList1").innerHTML += "<div class='CSB' id='IDSB" + (m + 0x1) + "'>Ø§Ù„Ø­Ù„Ù‚Ø© " + (m + 0x1) + "</div>";
    }
    addmewsys(0x1);
  }
}
function clickTag() {
  gtag('event', "download", {
    'format': $(this).parent().attr("class"),
    'host': $(this).text(),
    'anime': $('#or_name').text()
  });
}
function dowlikset() {
  document.getElementsByClassName("linkul")[0x0].innerHTML = '';
  try {
    document.getElementsByClassName("directD")[0x0].innerHTML = '';
  } catch (_0x430d32) {}
  if (document.getElementsByClassName('directD').length < 0x1) {
    document.getElementsByClassName('linkd')[0x0].innerHTML += "<ul class='directD'></ul>";
  }
  var _0xeae79b;
  var _0x436df0;
  var _0xf4055e = document.getElementById("normal").getElementsByTagName('li');
  var _0x3a2c84 = '';
  for (var _0x166269 = 0x0; _0x166269 < _0xf4055e.length; _0x166269++) {
    _0x436df0 = _0xf4055e[_0x166269].getAttribute("type");
    _0xeae79b = _0xf4055e[_0x166269].getAttribute('data');
    try {
      _0x3a2c84 = _0xf4055e[_0x166269].getAttribute("quality-data");
    } catch (_0x336455) {}
    if ("dood" == _0x436df0) {
      document.getElementsByClassName("linkul")[0x0].innerHTML += "<li class='" + _0x3a2c84 + "' ><a rel='nofollow ugc noopener' onclick='clickTag()' href='" + "" + 'https://dood.so/d/' + _0xeae79b + "' target='_blank'>" + _0xf4055e[_0x166269].innerHTML + "</a></li>";
    } else if ("vid4upd0" == _0x436df0) {
      document.getElementsByClassName("directD")[0x0].innerHTML += "<li class='" + _0x3a2c84 + "' ><a rel='nofollow ugc noopener' onclick='clickTag()' href='" + "" + "https://cdn2.vid4up.xyz/video/" + _0xeae79b + "' style='background-color: wheat;color: black;' target='_blank'>" + _0xf4055e[_0x166269].innerHTML + '</a></li>';
    } else if ("mediafire" == _0x436df0) {
      document.getElementsByClassName("linkul")[0x0].innerHTML += "<li class='" + _0x3a2c84 + "' ><a rel='nofollow ugc noopener' onclick='clickTag()' href='" + "" + "https://www.mediafire.com/file/" + _0xeae79b + "' target='_blank'>" + _0xf4055e[_0x166269].innerHTML + "</a></li>";
    } else if ("file-upload" == _0x436df0) {
      document.getElementsByClassName("linkul")[0x0].innerHTML += "<li class='" + _0x3a2c84 + "' ><a rel='nofollow ugc noopener' onclick='clickTag()' href='" + "" + 'https://www.file-upload.com/' + _0xeae79b + "' target='_blank'>" + _0xf4055e[_0x166269].innerHTML + "</a></li>";
    } else if ("solidfiles" == _0x436df0) {
      document.getElementsByClassName("linkul")[0x0].innerHTML += "<li class='" + _0x3a2c84 + "' ><a rel='nofollow ugc noopener' onclick='clickTag()' href='" + "" + "https://www.solidfiles.com/v/" + _0xeae79b + "' target='_blank'>" + _0xf4055e[_0x166269].innerHTML + "</a></li>";
    } else if ("sama-share" == _0x436df0) {
      document.getElementsByClassName("linkul")[0x0].innerHTML += "<li class='" + _0x3a2c84 + "' ><a rel='nofollow ugc noopener' onclick='clickTag()' href='" + "" + 'https://sama-share.com/' + _0xeae79b + "' target='_blank'>" + _0xf4055e[_0x166269].innerHTML + "</a></li>";
    } else if ('turbobit' == _0x436df0) {
      document.getElementsByClassName("linkul")[0x0].innerHTML += "<li class='" + _0x3a2c84 + "' ><a rel='nofollow ugc noopener' onclick='clickTag()' href='" + "" + "https://turbobit.net/" + _0xeae79b + ".html' target='_blank'>" + _0xf4055e[_0x166269].innerHTML + '</a></li>';
    } else if ("1fichier" == _0x436df0) {
      document.getElementsByClassName("linkul")[0x0].innerHTML += "<li class='" + _0x3a2c84 + "' ><a rel='nofollow ugc noopener' onclick='clickTag()' href='" + "" + "https://1fichier.com/?" + _0xeae79b + "' target='_blank'>" + _0xf4055e[_0x166269].innerHTML + "</a></li>";
    } else if ("doodrive" == _0x436df0) {
      document.getElementsByClassName("linkul")[0x0].innerHTML += "<li class='" + _0x3a2c84 + "' ><a rel='nofollow ugc noopener' onclick='clickTag()' href='" + "" + "https://doodrive.com/" + _0xeae79b + "' target='_blank'>" + _0xf4055e[_0x166269].innerHTML + "</a></li>";
    } else if ('nitro' == _0x436df0) {
      document.getElementsByClassName('linkul')[0x0].innerHTML += "<li class='" + _0x3a2c84 + "' ><a rel='nofollow ugc noopener' onclick='clickTag()' href='" + "" + "https://nitro.download/view/" + _0xeae79b + "' target='_blank'>" + _0xf4055e[_0x166269].innerHTML + "</a></li>";
    } else if ("uppom" == _0x436df0) {
      document.getElementsByClassName("linkul")[0x0].innerHTML += "<li class='" + _0x3a2c84 + "' ><a rel='nofollow ugc noopener' onclick='clickTag()' href='" + "" + "https://uppom.net/" + _0xeae79b + "' target='_blank'>" + _0xf4055e[_0x166269].innerHTML + '</a></li>';
    } else if ("mp4upload" == _0x436df0) {
      document.getElementsByClassName("linkul")[0x0].innerHTML += "<li class='" + _0x3a2c84 + "' ><a rel='nofollow ugc noopener' onclick='clickTag()' href='" + "" + 'https://www.mp4upload.com/' + _0xeae79b + "' target='_blank'>" + _0xf4055e[_0x166269].innerHTML + '</a></li>';
    } else if ("uptobox" == _0x436df0) {
      document.getElementsByClassName("linkul")[0x0].innerHTML += "<li class='" + _0x3a2c84 + "' ><a rel='nofollow ugc noopener' onclick='clickTag()' href='" + "" + "https://uptobox.com/" + _0xeae79b + "' target='_blank'>" + _0xf4055e[_0x166269].innerHTML + "</a></li>";
    } else if ("4shared" == _0x436df0) {
      document.getElementsByClassName("linkul")[0x0].innerHTML += "<li class='" + _0x3a2c84 + "' ><a rel='nofollow ugc noopener' onclick='clickTag()' href='https://www.4shared.com/get/" + _0xeae79b + "' target='_blank'>" + _0xf4055e[_0x166269].innerHTML + '</a></li>';
    } else if ("playtube" == _0x436df0) {
      document.getElementsByClassName("linkul")[0x0].innerHTML += "<li class='" + _0x3a2c84 + "' ><a rel='nofollow ugc noopener' onclick='clickTag()' href='" + "" + 'https://playtube.ws/' + _0xeae79b + "' target='_blank'>" + _0xf4055e[_0x166269].innerHTML + "</a></li>";
    } else if ("drive" == _0x436df0) {
      if (_0xeae79b.includes("view")) {
        document.getElementsByClassName("linkul")[0x0].innerHTML += "<li class='" + _0x3a2c84 + "' ><a rel='nofollow ugc noopener' onclick='clickTag()' href='" + "" + "https://drive.google.com/u/0/uc?id=" + _0xeae79b.split("%2F")[0x0] + "&export%3Ddownload' target='_blank'>" + _0xf4055e[_0x166269].innerHTML + '</a></li>';
      } else {
        document.getElementsByClassName("linkul")[0x0].innerHTML += "<li class='" + _0x3a2c84 + "' ><a rel='nofollow ugc noopener' onclick='clickTag()' href='" + "" + 'https://drive.google.com/u/0/uc?id=' + _0xeae79b + "&export%3Ddownload' target='_blank'>" + _0xf4055e[_0x166269].innerHTML + "</a></li>";
      }
    } else if ("mega" == _0x436df0) {
      document.getElementsByClassName("linkul")[0x0].innerHTML += "<li class='" + _0x3a2c84 + "' ><a rel='nofollow ugc noopener' onclick='clickTag()' href='" + "" + "https://mega.nz/file/" + _0xeae79b + "' target='_blank'>" + _0xf4055e[_0x166269].innerHTML + '</a></li>';
    } else if ("samaup" == _0x436df0) {
      document.getElementsByClassName("linkul")[0x0].innerHTML += "<li class='" + _0x3a2c84 + "' ><a rel='nofollow ugc noopener' onclick='clickTag()' href='" + "" + 'https://www.samaup.cc/' + _0xeae79b + "' target='_blank'>" + _0xf4055e[_0x166269].innerHTML + "</a></li>";
    }
    if ("fembed" == _0x436df0) {
      document.getElementsByClassName("linkul")[0x0].innerHTML += "<li class='" + _0x3a2c84 + "' ><a rel='nofollow ugc noopener' onclick='clickTag()' href='" + "" + "https://femax20.com/f/" + _0xeae79b + "' target='_blank'>" + _0xf4055e[_0x166269].innerHTML + "</a></li>";
    }
    if ('youdbox' == _0x436df0) {
      document.getElementsByClassName('linkul')[0x0].innerHTML += "<li class='" + _0x3a2c84 + "' ><a rel='nofollow ugc noopener' onclick='clickTag()' href='" + "" + "https://youdbox.net/" + _0xeae79b + "' target='_blank'>" + _0xf4055e[_0x166269].innerHTML + "</a></li>";
    }
  }
}
function display() {
  document.getElementsByClassName("divv2")[0x0].innerHTML = '';
}
document.onclick = function (_0x36f644) {
  if (document.getElementById("arabaime") && (s = l, _0x36f644.target.className.includes("CSB") ? l = "IDSB1" == _0x36f644.target.getAttribute('id') ? 0x1 : _0x36f644.target.getAttribute('id').split('B')[0x1] : "CSB spicial" == _0x36f644.target.className && (l = _0x36f644.target.getAttribute('id').split('B')[0x1]), _0x36f644.target.className.includes("CSB"))) {
    if (undefined == s) {
      s = 0x1;
    }
    document.getElementsByClassName("divv11")[s - 0x1].setAttribute('id', "hidee");
    document.getElementById("EpList1").getElementsByTagName("div")[s - 0x1].setAttribute("class", "CSB");
    document.getElementsByClassName("divv11")[l - 0x1].setAttribute('id', "normal");
    document.getElementById("EpList1").getElementsByTagName("div")[l - 0x1].setAttribute('class', "CSB videoselect");
    startFServer();
    if ((t = 0xa0) < 0x96) {
      antiAdBlock();
    }
    if (0x0 == addisup) {
      inVideoAD();
    }
    try {
      nepCount = parseInt(_0x36f644.target.getAttribute('id').split('B')[0x1]);
      nEp();
    } catch (_0x451ec1) {}
  }
  if (_0x36f644.target.className.includes("CSB")) {
    lastwatched(_0x36f644.target.getAttribute('id'), _0x36f644.target.getAttribute("class"), _0x36f644.target.innerHTML);
    if (document.getElementById("Alpha")) {
      a = n;
      n = "IDSB1" == _0x36f644.target.getAttribute('id') ? 0x1 : _0x36f644.target.getAttribute('id').split('B')[0x1];
      document.getElementById("EpList1").getElementsByTagName('div')[a - 0x1].setAttribute("class", "CSB");
      document.getElementById('EpList1').getElementsByTagName("div")[n - 0x1].setAttribute("class", "CSB videoselect");
      addmewsys(n);
      startFServer();
      if ((t = document.getElementsByClassName('iSideAds350')[0x0].clientHeight) < 0x96) {
        antiAdBlock();
      }
    }
  }
  if ('LI' == _0x36f644.target.tagName && 'ma' != _0x36f644.target.className) {
    selectedServer = _0x36f644.target.getAttribute("type");
    selectedServerQ = _0x36f644.target.getAttribute('quality-data');
    selectedServerS = _0x36f644.target.getAttribute("source");
    localStorage.setItem('selectedServer', selectedServer);
    localStorage.setItem("selectedServerQ", selectedServerQ);
    localStorage.setItem('selectedServerS', selectedServerS);
    _0x36f644.target.getAttribute("onclick");
    var _0x6caae1;
    var _0x10c945 = [];
    var _0x5b25d2 = _0x36f644.target.getAttribute("data");
    var _0x782a4e = _0x36f644.target.getAttribute("type");
    if (null !== _0x5b25d2) {
      if ("drive" === _0x782a4e) {
        if (_0x5b25d2.includes("/preview")) {
          document.getElementsByClassName("divv2_1")[0x0].innerHTML = "<iframe  style=\"display: block;\" " + ScreenMode + " class='newFrame' frameborder='0'  name='FRAME1' scrolling='no' src='https://drive.google.com/file/d/" + _0x5b25d2.split('/p')[0x0] + "/preview'></iframe>";
        } else {
          document.getElementsByClassName('divv2_1')[0x0].innerHTML = "<iframe  style=\"display: block;\" " + ScreenMode + " class='newFrame' frameborder='0'  name='FRAME1' scrolling='no' src='https://drive.google.com/file/d/" + _0x5b25d2 + "/preview'></iframe>";
        }
      } else if ("mp4upload" === _0x782a4e) {
        if (0x1 == firfoxCheck) {
          document.getElementsByClassName("divv2_1")[0x0].innerHTML = "<iframe sandbox=\"allow-top-navigation allow-scripts allow-forms\" style=\"display: block;\" " + ScreenMode + " class='newFrame' frameborder='0'  name='FRAME1' scrolling='no' src='https://www.mp4upload.com/embed-" + _0x5b25d2 + ".html'></iframe>";
        } else {
          document.getElementsByClassName('divv2_1')[0x0].innerHTML = "<div class=\"announce\"><div class=\"textP\">Ù†Ø¹ØªØ°Ø± Ù…Ù†Ùƒ Ø¹Ù„ÙŠ Ù‡Ø°Ù‡ Ø§Ù„Ø£Ø¹Ù„Ø§Ù†Ø§Øª Ø§Ù„Ù…Ø²Ø¹Ø¬Ø© Ùˆ Ù†Ø±Ø¬ÙˆØ§ Ø§Ù† ØªØ¹Ù„Ù… Ø§Ù†Ù†Ø§ Ù„Ø§ Ù†ØªØ­ÙƒÙ… Ø¨Ù‡Ø§ Ùˆ Ù„ÙƒÙ† Ù…ØªØµÙØ­ FireFox ÙŠØ­Ø¬Ø¨ Ù‡Ø°Ù‡ Ø§Ù„Ø§Ø¹Ù„Ø§Ù†Ø§Øª</div><div onclick=\"closeX()\" class=\"closeX\">X</div></div>";
          document.getElementsByClassName("divv2_1")[0x0].innerHTML += "<iframe style=\"display: block;\" " + ScreenMode + " class='newFrame' frameborder='0'  name='FRAME1' scrolling='no' src='https://www.mp4upload.com/embed-" + _0x5b25d2 + ".html'></iframe><a target='_blank' href='https://www.mp4upload.com/" + _0x5b25d2 + "'><div class=\"blockCheeters\"></div></a>";
        }
      } else if ("vidbem" === _0x782a4e) {
        document.getElementsByClassName("divv2_1")[0x0].innerHTML = "<iframe style=\"display: block;\" " + ScreenMode + " class='newFrame' frameborder='0'  name='FRAME1' scrolling='no' src='https://vidbem.com/embed-" + _0x5b25d2 + ".html'></iframe>";
      } else if ('vidbam' === _0x782a4e) {
        document.getElementsByClassName("divv2_1")[0x0].innerHTML = "<iframe style=\"display: block;\" " + ScreenMode + " class='newFrame' frameborder='0'  name='FRAME1' scrolling='no' src='https://vidbem.com/embed-" + _0x5b25d2 + ".html'></iframe>";
      } else if ("segavid" === _0x782a4e) {
        document.getElementsByClassName("divv2_1")[0x0].innerHTML = "<iframe style=\"display: block;\" " + ScreenMode + " class='newFrame' frameborder='0'  name='FRAME1' scrolling='no' src='https://segavid.com/embed-" + _0x5b25d2 + ".html'></iframe>";
      } else if ('sblanh' === _0x782a4e) {
        document.getElementsByClassName("divv2_1")[0x0].innerHTML = "<iframe style=\"display: block;\" " + ScreenMode + " class='newFrame' frameborder='0'  name='FRAME1' scrolling='no' src='https://sblanh.com/e/" + _0x5b25d2 + "'></iframe>";
      } else if ("videa" === _0x782a4e) {
        document.getElementsByClassName("divv2_1")[0x0].innerHTML = "<iframe style=\"display: block;\" " + ScreenMode + " class='newFrame' frameborder='0'  name='FRAME1' scrolling='no' src='https://videa.hu/player?v=" + _0x5b25d2 + "'></iframe>";
      } else if ("highload" === _0x782a4e) {
        document.getElementsByClassName('divv2_1')[0x0].innerHTML = "<iframe style=\"display: block;\" " + ScreenMode + " class='newFrame' frameborder='0'  name='FRAME1' scrolling='no' src='https://highload.to/e/" + _0x5b25d2 + "'></iframe>";
      } else if ('upvideo' === _0x782a4e) {
        document.getElementsByClassName("divv2_1")[0x0].innerHTML = "<iframe style=\"display: block;\" " + ScreenMode + " class='newFrame' frameborder='0'  name='FRAME1' scrolling='no' src='https://upvideo.to/e/" + _0x5b25d2 + "'></iframe>";
      } else if ("dailymotion" === _0x782a4e) {
        document.getElementsByClassName("divv2_1")[0x0].innerHTML = "<iframe style=\"display: block;\" " + ScreenMode + " class='newFrame' frameborder='0'  name='FRAME1' scrolling='no' src='https://dailymotion.com/embed/video/" + _0x5b25d2 + "'></iframe>";
      } else if ("solidfiles" === _0x782a4e) {
        document.getElementsByClassName("divv2_1")[0x0].innerHTML = "<iframe style=\"display: block;\" " + ScreenMode + " class='newFrame' frameborder='0'  name='FRAME1' scrolling='no' src='https://www.solidfiles.com/e/" + _0x5b25d2 + "'></iframe>";
      } else if ("vid4up" === _0x782a4e) {
        document.getElementsByClassName("divv2_1")[0x0].innerHTML = "<iframe sandbox=\"allow-top-navigation allow-scripts allow-forms allow-same-origin\" style=\"display: block;\" " + ScreenMode + " class='newFrame' frameborder='0'  name='FRAME1' scrolling='no' src='https://cdn2.vid4up.xyz/embedvideo/" + _0x5b25d2 + "'></iframe>";
      } else if ("animemixat" === _0x782a4e) {
        document.getElementsByClassName('divv2_1')[0x0].innerHTML = "<iframe style=\"display: block;\" " + ScreenMode + " class='newFrame' frameborder='0'  name='FRAME1' scrolling='no' src='https://www.anime4up.net/player/" + _0x5b25d2 + "'></iframe>";
      } else if ("vidbom" === _0x782a4e) {
        document.getElementsByClassName("divv2_1")[0x0].innerHTML = "<iframe  style=\"display: block;\" " + ScreenMode + " class='newFrame' frameborder='0'  name='FRAME1' scrolling='no' src='https://vidbem.com/embed-" + _0x5b25d2 + ".html'></iframe>";
      } else if ('vedbom' === _0x782a4e) {
        document.getElementsByClassName("divv2_1")[0x0].innerHTML = "<iframe  style=\"display: block;\" " + ScreenMode + " class='newFrame' frameborder='0'  name='FRAME1' scrolling='no' src='https://vedbom.com/embed-" + _0x5b25d2 + ".html'></iframe>";
      } else if ("uqload" === _0x782a4e) {
        document.getElementsByClassName('divv2_1')[0x0].innerHTML = "<iframe sandbox=\"allow-top-navigation allow-scripts allow-forms allow-same-origin\" style=\"display: block;\" " + ScreenMode + " class='newFrame' frameborder='0'  name='FRAME1' scrolling='no' src='https://uqload.com/embed-" + _0x5b25d2 + ".html'></iframe>";
      } else if ("ninjastream" === _0x782a4e) {
        document.getElementsByClassName("divv2_1")[0x0].innerHTML = "<iframe sandbox=\"allow-top-navigation allow-scripts allow-forms allow-same-origin\" style=\"display: block;\" " + ScreenMode + " class='newFrame' frameborder='0'  name='FRAME1' scrolling='no' src='https://ninjastream.to/watch/" + _0x5b25d2 + "'></iframe>";
      } else if ('userload' === _0x782a4e) {
        document.getElementsByClassName("divv2_1")[0x0].innerHTML = "<iframe sandbox=\"allow-top-navigation allow-scripts allow-forms allow-same-origin\" style=\"display: block;\" " + ScreenMode + " class='newFrame' frameborder='0'  name='FRAME1' scrolling='no' src='https://userload.co/embed/" + _0x5b25d2 + "'></iframe>";
      } else if ("vedshare" === _0x782a4e) {
        document.getElementsByClassName('divv2_1')[0x0].innerHTML = "<iframe sandbox=\"allow-top-navigation allow-scripts allow-forms allow-same-origin\" style=\"display: block;\" " + ScreenMode + " class='newFrame' frameborder='0'  name='FRAME1' scrolling='no' src='https://vedshare.com/embed-" + _0x5b25d2 + ".html'></iframe>";
      } else if ('myviid' === _0x782a4e) {
        document.getElementsByClassName('divv2_1')[0x0].innerHTML = "<iframe sandbox=\"allow-top-navigation allow-scripts allow-forms allow-same-origin\" style=\"display: block;\" " + ScreenMode + " class='newFrame' frameborder='0'  name='FRAME1' scrolling='no' src='https://myviid.net/embed-" + _0x5b25d2 + ".html'></iframe>";
      } else if ("govid" === _0x782a4e) {
        document.getElementsByClassName('divv2_1')[0x0].innerHTML = "<iframe sandbox=\"allow-top-navigation allow-scripts allow-forms allow-same-origin\" style=\"display: block;\" " + ScreenMode + " class='newFrame' frameborder='0'  name='FRAME1' scrolling='no' src='https://govid.cyou/embed-" + _0x5b25d2 + ".html'></iframe>";
      } else if ("upstream" === _0x782a4e) {
        document.getElementsByClassName("divv2_1")[0x0].innerHTML = "<iframe sandbox=\"allow-top-navigation allow-scripts allow-forms allow-same-origin\" style=\"display: block;\" " + ScreenMode + " class='newFrame' frameborder='0'  name='FRAME1' scrolling='no' src='https://upstream.to/embed-" + _0x5b25d2 + ".html'></iframe>";
      } else if ('playtube' === _0x782a4e) {
        document.getElementsByClassName('divv2_1')[0x0].innerHTML = "<iframe style=\"display: block;\" " + ScreenMode + " class='newFrame' frameborder='0'  name='FRAME1' scrolling='no' src='https://playtube.ws/embed-" + _0x5b25d2 + ".html'></iframe>";
      } else if ("dood" === _0x782a4e) {
        document.getElementsByClassName("divv2_1")[0x0].innerHTML = "<div class=\"announce\"><div class=\"textP\">Ù†Ø¹ØªØ°Ø± Ø¹Ù„ÙŠ Ù‡Ø°Ù‡ Ø§Ù„Ø§Ø¹Ù„Ø§Ù†Ø§Øª Ø§Ù„Ù…Ø²Ø¹Ø¬Ø© ÙÙ‡ÙŠ Ù…Ù† Ù‡Ø°Ø§ Ø§Ù„Ø³ÙŠØ±ÙØ± Ùˆ Ù„Ø§ ÙŠÙ…ÙƒÙ†Ù†Ø§ Ø§Ù„ØªØ­ÙƒÙ… Ø¨Ù‡Ø§</div><div onclick=\"closeX()\" class=\"closeX\">X</div></div>";
        document.getElementsByClassName("divv2_1")[0x0].innerHTML += "<iframe style=\"display: block;\" " + ScreenMode + " class='newFrame' frameborder='0'  name='FRAME1' scrolling='no' src='https://dood.so/e/" + _0x5b25d2 + "'></iframe>";
      } else if ("doodstream" === _0x782a4e) {
        document.getElementsByClassName('divv2_1')[0x0].innerHTML = "<div class=\"announce\"><div class=\"textP\">Ù†Ø¹ØªØ°Ø± Ø¹Ù„ÙŠ Ù‡Ø°Ù‡ Ø§Ù„Ø§Ø¹Ù„Ø§Ù†Ø§Øª Ø§Ù„Ù…Ø²Ø¹Ø¬Ø© ÙÙ‡ÙŠ Ù…Ù† Ù‡Ø°Ø§ Ø§Ù„Ø³ÙŠØ±ÙØ± Ùˆ Ù„Ø§ ÙŠÙ…ÙƒÙ†Ù†Ø§ Ø§Ù„ØªØ­ÙƒÙ… Ø¨Ù‡Ø§</div><div onclick=\"closeX()\" class=\"closeX\">X</div></div>";
        document.getElementsByClassName("divv2_1")[0x0].innerHTML += "<iframe style=\"display: block;\" " + ScreenMode + " class='newFrame' frameborder='0'  name='FRAME1' scrolling='no' src='https://dood.so/e/" + _0x5b25d2 + "'></iframe>";
      } else if ("mixdrop" === _0x782a4e) {
        document.getElementsByClassName("divv2_1")[0x0].innerHTML = "<iframe style=\"display: block;\" " + ScreenMode + " class='newFrame' frameborder='0'  name='FRAME1' scrolling='no' src='https://mixdrop.to/e/" + _0x5b25d2 + "'></iframe>";
      } else if ('Ok' === _0x782a4e) {
        document.getElementsByClassName("divv2_1")[0x0].innerHTML = "<iframe style=\"display: block;\" " + ScreenMode + " class='newFrame' frameborder='0'  name='FRAME1' scrolling='no' src='https://www.ok.ru/videoembed/" + _0x5b25d2 + "'></iframe>";
      } else if ('ok' === _0x782a4e) {
        document.getElementsByClassName("divv2_1")[0x0].innerHTML = "<iframe style=\"display: block;\" " + ScreenMode + " class='newFrame' frameborder='0'  name='FRAME1' scrolling='no' src='https://www.ok.ru/videoembed/" + _0x5b25d2 + "'></iframe>";
      } else if ("fembed" === _0x782a4e) {
        document.getElementsByClassName("divv2_1")[0x0].innerHTML = "<iframe style=\"display: block;\" " + ScreenMode + " class='newFrame' frameborder='0'  name='FRAME1' scrolling='no' src='https://www.fembed.com/v/" + _0x5b25d2 + "'></iframe>";
      } else if ("temp" === _0x782a4e) {
        document.getElementsByClassName('divv2_1')[0x0].innerHTML = "<iframe style=\"display: block;\" " + ScreenMode + " class='newFrame' frameborder='0'  name='FRAME1' scrolling='no' src='" + _0x5b25d2 + "'></iframe>";
      } else if ("vidhd" === _0x782a4e) {
        document.getElementsByClassName("divv2_1")[0x0].innerHTML = "<iframe style=\"display: block;\" " + ScreenMode + " class='newFrame' frameborder='0'  name='FRAME1' scrolling='no' src='https://vidhd.net/embed-" + _0x5b25d2 + ".html'></iframe>";
      } else if ("holavid" === _0x782a4e) {
        document.getElementsByClassName("divv2_1")[0x0].innerHTML = "<iframe style=\"display: block;\" " + ScreenMode + " class='newFrame' frameborder='0'  name='FRAME1' scrolling='no' src='https://holavid.com/embed-" + _0x5b25d2 + ".html'></iframe>";
      } else if ("vidbm" === _0x782a4e) {
        document.getElementsByClassName("divv2_1")[0x0].innerHTML = "<iframe style=\"display: block;\" " + ScreenMode + " class='newFrame' frameborder='0'  name='FRAME1' scrolling='no' src='https://vidbm.com/embed-" + _0x5b25d2 + ".html'></iframe>";
      } else if ("govid" === _0x782a4e) {
        document.getElementsByClassName('divv2_1')[0x0].innerHTML = "<iframe style=\"display: block;\" " + ScreenMode + " class='newFrame' frameborder='0'  name='FRAME1' scrolling='no' src='https://govid.me/embed-" + _0x5b25d2 + ".html'></iframe>";
      } else if ("uptobox" === _0x782a4e) {
        document.getElementsByClassName("divv2_1")[0x0].innerHTML = "<iframe style=\"display: block;\" " + ScreenMode + " class='newFrame' frameborder='0'  name='FRAME1' scrolling='no' src='https://uptostream.com/iframe/" + _0x5b25d2 + "'></iframe>";
      } else if ("uptostream" === _0x782a4e) {
        document.getElementsByClassName('divv2_1')[0x0].innerHTML = "<iframe style=\"display: block;\" " + ScreenMode + " class='newFrame' frameborder='0'  name='FRAME1' scrolling='no' src='https://uptostream.com/iframe/" + _0x5b25d2 + "'></iframe>";
      } else if ("samaup" === _0x782a4e) {
        document.getElementsByClassName("divv2_1")[0x0].innerHTML = "<iframe style=\"display: block;\" " + ScreenMode + " class='newFrame' frameborder='0'  name='FRAME1' scrolling='no' src='https://samaup.cc/embed-" + _0x5b25d2 + '-' + document.getElementsByClassName("divv2_1")[0x0].clientWidth + 'x' + document.getElementsByClassName('divv2_1')[0x0].clientHeight + ".html'></iframe>";
      } else if ("watchsb" === _0x782a4e) {
        document.getElementsByClassName("divv2_1")[0x0].innerHTML = "<iframe style=\"display: block;\" " + ScreenMode + " class='newFrame' frameborder='0'  name='FRAME1' scrolling='no' src='https://watchsb.com/e/" + _0x5b25d2 + "'></iframe>";
      } else if ("asnwish" === _0x782a4e) {
        document.getElementsByClassName("divv2_1")[0x0].innerHTML = "<iframe style=\"display: block;\" " + ScreenMode + " class='newFrame' frameborder='0'  name='FRAME1' scrolling='no' src='https://asnwish.com/e/" + _0x5b25d2 + "'></iframe>";
      } else if ("soraplay" === _0x782a4e) {
        document.getElementsByClassName("divv2_1")[0x0].innerHTML = "<iframe style=\"display: block;\" " + ScreenMode + " class='newFrame' frameborder='0'  name='FRAME1' scrolling='no' src='https://soraplay.xyz/embed/" + _0x5b25d2 + "'></iframe>";
      } else if ('vidyard' === _0x782a4e) {
        document.getElementsByClassName("divv2_1")[0x0].innerHTML = "<iframe style=\"display: block;\" " + ScreenMode + " class='newFrame' frameborder='0'  name='FRAME1' scrolling='no' src='https://play.vidyard.com/" + _0x5b25d2 + "'></iframe>";
      } else if ("youtube" === _0x782a4e) {
        document.getElementsByClassName("divv2_1")[0x0].innerHTML = "<iframe style=\"display: block;\" " + ScreenMode + " class='newFrame' frameborder='0'  name='FRAME1' scrolling='no' src='https://www.youtube.com/embed/" + _0x5b25d2 + "'></iframe>";
      } else if ("vidbam" === _0x782a4e) {
        document.getElementsByClassName('divv2_1')[0x0].innerHTML = "<iframe style=\"display: block;\" " + ScreenMode + " class='newFrame' frameborder='0'  name='FRAME1' scrolling='no' src='https://vidbam.org/embed-" + _0x5b25d2 + ".html'></iframe>";
      } else if ("vidshar" === _0x782a4e) {
        document.getElementsByClassName("divv2_1")[0x0].innerHTML = "<iframe style=\"display: block;\" " + ScreenMode + " class='newFrame' frameborder='0'  name='FRAME1' scrolling='no' src='https://vidshar.org/embed-" + _0x5b25d2 + ".html'></iframe>";
      } else if ('goved' === _0x782a4e) {
        document.getElementsByClassName("divv2_1")[0x0].innerHTML = "<iframe style=\"display: block;\" " + ScreenMode + " class='newFrame' frameborder='0'  name='FRAME1' scrolling='no' src='https://goved.org/embed-" + _0x5b25d2 + ".html'></iframe>";
      } else if ("4shared" === _0x782a4e) {
        document.getElementsByClassName("divv2_1")[0x0].innerHTML = "<iframe style=\"display: block;\" " + ScreenMode + " class='newFrame' frameborder='0'  name='FRAME1' scrolling='no' src='https://www.4shared.com/web/embed/file/" + _0x5b25d2.slice(0x0, 0xa) + "'></iframe>";
      }
      if ('top4top' === _0x782a4e) {
        document.getElementsByClassName("divv2_1")[0x0].innerHTML = "<iframe style=\"display: block;\" " + ScreenMode + " class='newFrame' frameborder='0'  name='FRAME1' scrolling='no' src='" + _0x5b25d2 + "'></iframe>";
      } else if ("vidshare" === _0x782a4e) {
        document.getElementsByClassName("divv2_1")[0x0].innerHTML = "<iframe style=\"display: block;\" " + ScreenMode + " class='newFrame' frameborder='0'  name='FRAME1' scrolling='no' src='https://vidshare.tv/embed-" + _0x5b25d2 + ".html'></iframe>";
      } else if ("sendvid" === _0x782a4e) {
        document.getElementsByClassName("divv2_1")[0x0].innerHTML = "<iframe style=\"display: block;\" " + ScreenMode + " class='newFrame' frameborder='0'  name='FRAME1' scrolling='no' src='https://sendvid.com/embed/" + _0x5b25d2 + "'></iframe>";
      } else if ("sendvid" === _0x782a4e) {
        document.getElementsByClassName("divv2_1")[0x0].innerHTML = "<iframe style=\"display: block;\" " + ScreenMode + " class='newFrame' frameborder='0'  name='FRAME1' scrolling='no' src='https://sendvid.com/embed/" + _0x5b25d2 + "'></iframe>";
      } else if ("streamhub" === _0x782a4e) {
        document.getElementsByClassName("divv2_1")[0x0].innerHTML = "<iframe style=\"display: block;\" " + ScreenMode + " class='newFrame' frameborder='0'  name='FRAME1' scrolling='no' src='https://streamhub.to/e/" + _0x5b25d2 + "'></iframe>";
      } else if ("clipwatching" === _0x782a4e) {
        document.getElementsByClassName("divv2_1")[0x0].innerHTML = "<iframe style=\"display: block;\" " + ScreenMode + " class='newFrame' frameborder='0'  name='FRAME1' scrolling='no' src='https://clipwatching.com/embed-" + _0x5b25d2 + ".html'></iframe>";
      } else if ('vidfast' === _0x782a4e) {
        document.getElementsByClassName("divv2_1")[0x0].innerHTML = "<iframe style=\"display: block;\" " + ScreenMode + " class='newFrame' frameborder='0'  name='FRAME1' scrolling='no' src='https://vidfast.co/embed-" + _0x5b25d2 + ".html'></iframe>";
      } else if ("animeup" === _0x782a4e) {
        document.getElementsByClassName('divv2_1')[0x0].innerHTML = "<iframe sandbox=\"allow-top-navigation allow-scripts allow-forms allow-same-origin\" style=\"display: block;\" " + ScreenMode + " class='newFrame' frameborder='0'  name='FRAME1' scrolling='no' src='https://www.anime4up.net/player/" + _0x5b25d2 + "'></iframe>";
      } else if ("mega" === _0x782a4e) {
        _0x5b25d2 = _0x5b25d2.replace(":/mega.nz/embed#!", '');
        document.getElementsByClassName("divv2_1")[0x0].innerHTML = "<iframe style=\"display: block;\" " + ScreenMode + " class='newFrame' frameborder='0'  name='FRAME1' scrolling='no' src='https://mega.nz/embed/" + _0x5b25d2 + "'></iframe>";
        for (var _0x2423b2 = 0x0; _0x2423b2 < _0x5b25d2.length; _0x2423b2++) {
          if ('#' != _0x5b25d2[_0x2423b2]) {
            _0x10c945[_0x2423b2] = _0x5b25d2[_0x2423b2];
          } else {
            _0x10c945[_0x2423b2] = "%23";
          }
        }
        _0x10c945.splice(0x0, _0x10c945.length);
      } else if ("openload" === _0x782a4e) {
        document.getElementsByClassName('divv2_1')[0x0].innerHTML = "<iframe style=\"display: block;\" " + ScreenMode + " class='newFrame' frameborder='0'  name='FRAME1' scrolling='no' src='https://openload.co/embed/" + _0x5b25d2 + "'></iframe>";
      } else if ('vid4up' === _0x782a4e) {
        document.getElementsByClassName("divv2_1")[0x0].innerHTML = "<iframe sandbox=\"allow-top-navigation allow-scripts allow-forms allow-same-origin\" style=\"display: block;\" " + ScreenMode + " class='newFrame' frameborder='0'  name='FRAME1' scrolling='no' src='https://cdn2.vid4up.xyz/embedvideo/" + _0x5b25d2 + "'></iframe>";
      } else if ("yourupload" === _0x782a4e) {
        document.getElementsByClassName("divv2_1")[0x0].innerHTML = "<iframe style=\"display: block;\" " + ScreenMode + " class='newFrame' frameborder='0'  name='FRAME1' scrolling='no' src='https://www.yourupload.com/embed/" + _0x5b25d2 + "'></iframe>";
      } else if ("yonaplay" === _0x782a4e) {
        document.getElementsByClassName("divv2_1")[0x0].innerHTML = "<iframe style=\"display: block;\" " + ScreenMode + " class='newFrame' frameborder='0'  name='FRAME1' scrolling='no' src='https://yonaplay.org/embed.php?id=" + _0x5b25d2 + "'></iframe>";
      }
      if ("upvideo" === _0x782a4e) {
        document.getElementsByClassName('divv2_1')[0x0].innerHTML = "<iframe style=\"display: block;\" " + ScreenMode + " class='newFrame' frameborder='0'  name='FRAME1' scrolling='no' src='https://upvideo.to/e/" + _0x5b25d2 + "'></iframe>";
      }
      if ("yuistream" === _0x782a4e) {
        document.getElementsByClassName('divv2_1')[0x0].innerHTML = "<iframe style=\"display: block;\" " + ScreenMode + " class='newFrame' frameborder='0'  name='FRAME1' scrolling='no' src='https://yuistream.xyz/v/" + _0x5b25d2 + "'></iframe>";
      }
      if ("vanfem" === _0x782a4e) {
        document.getElementsByClassName("divv2_1")[0x0].innerHTML = "<iframe style=\"display: block;\" " + ScreenMode + " class='newFrame' frameborder='0'  name='FRAME1' scrolling='no' src='https://vanfem.com/v/" + _0x5b25d2 + "'></iframe>";
      }
      if ('fembed' === _0x782a4e) {
        document.getElementsByClassName("divv2_1")[0x0].innerHTML = "<iframe style=\"display: block;\" " + ScreenMode + " class='newFrame' frameborder='0'  name='FRAME1' scrolling='no' src='https://fembed.com/v/" + _0x5b25d2 + "'></iframe>";
      }
      if ("highload" === _0x782a4e) {
        document.getElementsByClassName("divv2_1")[0x0].innerHTML = "<iframe style=\"display: block;\" " + ScreenMode + " class='newFrame' frameborder='0'  name='FRAME1' scrolling='no' src='https://highload.to/v/" + _0x5b25d2 + "'></iframe>";
      }
      if (0x1 == checkfullscreem) {
        setFullStyle();
      }
    }
    _0x6caae1 = (_0x6caae1 = document.getElementsByClassName("newFrame")[0x0].getAttribute('src')).replace('#', "%23");
    _0x36f644.target.innerHTML;
    document.getElementById("arabaime");
  }
  if (null != document.getElementById('PlayerBody12')) {
    dowlikset();
    avaliabeQuality();
    getQuality(QualityPH);
  }
};
if (null != document.getElementById('PlayerBody12')) {
  avaliabeQuality();
  dowlikset();
}
var datid;
var host;
var tempIL;
var MegaData1 = [];
var lemIL = document.getElementsByTagName('il');
for (var x = 0x0; x < lemIL.length; x++) {
  tempIL = lemIL[x].innerHTML;
  datid = lemIL[x].getAttribute('datid');
  host = lemIL[x].getAttribute("host");
  for (var o = 0x0; o < datid.length; o++) {
    if ('#' != datid[o]) {
      MegaData1[o] = datid[o];
    } else {
      MegaData1[o] = "%23";
    }
  }
  if ("mega" == host) {
    lemIL[x].innerHTML = "<a href='https://mega.nz/" + MegaData1.join('') + "'>" + tempIL + "</a>";
  } else if ("3rbup" == host) {
    lemIL[x].innerHTML = "<a href='https://3rbup.com/" + MegaData1.join('') + "'>" + tempIL + "</a>";
  }
  MegaData1.splice(0x0, MegaData1.length);
}
var LWarr = [];
var LWarr2 = [];
var LWarrID = [];
var LWarrID2 = [];
var LWarrInnner = [];
var LWarrInnner2 = [];
var LWarrimg = [];
var LWarrTitle = [];
try {
  if (null !== JSON.parse(localStorage.getItem("lastWatchedMedia"))) {
    LWarr = JSON.parse(localStorage.getItem("lastWatchedMedia"));
    LWarrID = JSON.parse(localStorage.getItem("lastWatchedid"));
    LWarrInnner = JSON.parse(localStorage.getItem("lastWatchedInner"));
    LWarrimg = JSON.parse(localStorage.getItem("lastWatchedPoster"));
    LWarrTitle = JSON.parse(localStorage.getItem("lastWatchedTitle"));
  }
} catch (_0x3f7643) {}
var lEpIndex = 0x0;
var lEpIndexCheck = 0x0;
function lastwatched(_0x4796d7, _0x1a88da, _0x20ebab) {
  try {
    if (null !== LWarr) {
      for (var _0x1b0291 = 0x0; _0x1b0291 < LWarr.length; _0x1b0291++) {
        if (LWarr[_0x1b0291] == window.location.href) {
          lEpIndexCheck = 0x1;
          lEpIndex = _0x1b0291;
          break;
        }
      }
      if (0x0 == lEpIndexCheck) {
        LWarr[lEpIndex = LWarr.length] = window.location.href;
        LWarrimg[lEpIndex] = document.getElementById("poster").getElementsByTagName("img")[0x0].getAttribute("src");
        LWarrTitle[lEpIndex] = document.getElementById("or_name").innerHTML;
      }
    } else {
      LWarr[0x0] = window.location.href;
      LWarrimg[0x0] = document.getElementById('poster').getElementsByTagName('img')[0x0].getAttribute("src");
      LWarrTitle[lEpIndex] = document.getElementById("or_name").innerHTML;
    }
    localStorage.setItem("lastWatchedMedia", JSON.stringify(LWarr));
    localStorage.setItem("lastWatchedPoster", JSON.stringify(LWarrimg));
    localStorage.setItem("lastWatchedTitle", JSON.stringify(LWarrTitle));
    if (_0x1a88da.includes("NextEp")) {
      LWarrID[lEpIndex] = "IDSB" + (parseInt(_0x4796d7.split('B')[0x1]) - 0x1);
      localStorage.setItem('lastWatchedid', JSON.stringify(LWarrID));
      LWarrInnner[lEpIndex] = document.getElementById("IDSB" + (parseInt(_0x4796d7.split('B')[0x1]) - 0x1)).innerHTML;
      localStorage.setItem("lastWatchedInner", JSON.stringify(LWarrInnner));
    } else {
      LWarrID[lEpIndex] = 'IDSB' + parseInt(_0x4796d7.split('B')[0x1]);
      localStorage.setItem("lastWatchedid", JSON.stringify(LWarrID));
      LWarrInnner[lEpIndex] = _0x20ebab;
      localStorage.setItem('lastWatchedInner', JSON.stringify(LWarrInnner));
    }
  } catch (_0x23b6cb) {}
}
try {
  LWarr2 = JSON.parse(localStorage.getItem("lastWatchedMedia"));
  LWarrID2 = JSON.parse(localStorage.getItem("lastWatchedid"));
  LWarrInnner2 = JSON.parse(localStorage.getItem("lastWatchedInner"));
  for (var c = 0x0; c < LWarr2.length; c++) {
    if (LWarr2[c] == window.location.href) {
      lEpIndexCheck = 0x1;
      lEpIndex = c;
      break;
    }
  }
  if (0x1 == lEpIndexCheck) {
    if (document.getElementById("EpList1").getElementsByClassName("CSB")[document.getElementById('EpList1').getElementsByClassName("CSB").length - 0x1].getAttribute('id') == LWarrID2[lEpIndex]) {
      document.getElementsByClassName("divv2_1")[0x0].innerHTML = "<div id=\"lastwatched\"> <div class=\"lastwatched\"> <span style=\"display: table-cell;\"><div class=\"CSB\" id=\"" + LWarrID2[lEpIndex] + "\" style=\"float: right;margin-left: 0.5em;background: #d5d5d5; color: black;\">" + LWarrInnner2[lEpIndex] + "</div> Ù‡ÙŠ Ø£Ø®Ø± Ù…Ø§ Ø´Ø§Ù‡Ø¯ØªÙ‡</span> <span>Ù‡Ù„ ØªØ±ÙŠØ¯ Ø§Ù„Ø§Ù†ØªÙ‚Ø§Ù„ Ø§Ù„ÙŠ</span> <span style=\"text-align: center;display: grid;margin: 3%;\"> <div class=\"CSB\" id=\"" + LWarrID2[lEpIndex] + "\" style=\"float: right;margin: 0.5em;background: #333 ;\">" + LWarrInnner2[lEpIndex] + "</div></span> </div> </div>";
    } else {
      document.getElementsByClassName("divv2_1")[0x0].innerHTML = "<div id=\"lastwatched\"> <div class=\"lastwatched\"> <span style=\"display: table-cell;\"><div class=\"CSB\" id=\"" + LWarrID2[lEpIndex] + "\" style=\"float: right;margin-left: 0.5em;background: #d5d5d5; color: black;\">" + LWarrInnner2[lEpIndex] + "</div> Ù‡ÙŠ Ø£Ø®Ø± Ù…Ø§ Ø´Ø§Ù‡Ø¯ØªÙ‡</span> <span>Ù‡Ù„ ØªØ±ÙŠØ¯ Ø§Ù„Ø§Ù†ØªÙ‚Ø§Ù„ Ø§Ù„ÙŠ</span> <span style=\"display: table-cell;margin: 3%;\"> <div class=\"CSB\" id=\"" + LWarrID2[lEpIndex] + "\" style=\"float: right;margin: 0.5em;background: #333 ;\">" + LWarrInnner2[lEpIndex] + "</div> Ø§Ùˆ <div class=\"CSB\" id=\"IDSB" + (parseInt(LWarrID2[lEpIndex].replace(/^\D+/g, '')) + 0x1) + "\" style=\"float: left;margin: 0.5em;background: #333 ;\">Ø§Ù„Ø­Ù„Ù‚Ø© " + (parseInt(LWarrInnner2[lEpIndex].replace(/^\D+/g, '')) + 0x1) + "</div></span> </div> </div>";
    }
  }
} catch (_0x11331a) {}
function warrninngadd() {
  document.getElementsByClassName("softwarrninng")[0x0].innerHTML = "Ø§Ù„Ø£Ù†Ù…ÙŠ Ù…ÙˆØ¬ÙˆØ¯ Ø¨Ø§Ù„ÙØ¹Ù„ ÙÙŠ Ø§Ù„Ù‚Ø§Ø¦Ù…Ø©";
  document.getElementsByClassName("softwarrninng")[0x0].setAttribute('class', "softwarrninng blue");
  setTimeout(function () {
    document.getElementsByClassName("softwarrninng")[0x0].setAttribute("class", "softwarrninng");
  }, 0xbb8);
}
function favList() {
  try {
    var _0x164dd4 = [];
    var _0x36eb26 = [];
    var _0x207e82 = [];
    var _0x2c4b19 = 0x0;
    var _0x5999c4 = document.getElementById("poster").getElementsByTagName("img")[0x0].getAttribute("src");
    var _0x2388a2 = window.location.href;
    try {
      if (null !== JSON.parse(localStorage.getItem("favTitle"))) {
        _0x164dd4 = JSON.parse(localStorage.getItem("favLinks"));
        _0x36eb26 = JSON.parse(localStorage.getItem('favImg'));
        _0x207e82 = JSON.parse(localStorage.getItem("favTitle"));
      }
    } catch (_0x292565) {}
    for (var _0x15c459 = 0x0; _0x15c459 < _0x164dd4.length; _0x15c459++) {
      if (_0x164dd4[_0x15c459] == _0x2388a2) {
        _0x2c4b19 = 0x1;
      }
    }
    if (0x1 == _0x2c4b19) {
      warrninngadd();
    } else {
      _0x164dd4[_0x164dd4.length] = _0x2388a2;
      _0x36eb26[_0x164dd4.length] = _0x5999c4;
      _0x207e82[_0x164dd4.length] = document.getElementById("or_name").innerHTML;
      localStorage.setItem("favLinks", JSON.stringify(_0x164dd4));
      localStorage.setItem('favImg', JSON.stringify(_0x36eb26));
      localStorage.setItem("favTitle", JSON.stringify(_0x207e82));
      document.getElementsByClassName("favadd")[0x0].setAttribute("class", "favadd blue");
      setTimeout(function () {
        document.getElementsByClassName('favadd')[0x0].setAttribute('class', 'favadd');
      }, 0xfa0);
    }
  } catch (_0x318f6f) {}
}
function watchingList() {
  try {
    var _0xd2fffd = [];
    var _0x6f21d1 = [];
    var _0x2029e0 = [];
    var _0x1fa067 = 0x0;
    var _0x1e9a92 = window.location.href;
    try {
      if (null !== JSON.parse(localStorage.getItem("watchingLinks"))) {
        _0xd2fffd = JSON.parse(localStorage.getItem("watchingLinks"));
        _0x6f21d1 = JSON.parse(localStorage.getItem('watchingImg'));
        _0x2029e0 = JSON.parse(localStorage.getItem("watchingTitle"));
      }
    } catch (_0x2dcb12) {}
    for (var _0x36d823 = 0x0; _0x36d823 < _0xd2fffd.length; _0x36d823++) {
      if (_0xd2fffd[_0x36d823] == _0x1e9a92) {
        _0x1fa067 = 0x1;
      }
    }
    if (0x1 == _0x1fa067) {
      warrninngadd();
    } else {
      _0xd2fffd[_0xd2fffd.length] = _0x1e9a92;
      _0x6f21d1[_0xd2fffd.length] = document.getElementById("poster").getElementsByTagName("img")[0x0].getAttribute("src");
      _0x2029e0[_0xd2fffd.length] = document.getElementById("or_name").innerHTML;
      localStorage.setItem("watchingLinks", JSON.stringify(_0xd2fffd));
      localStorage.setItem('watchingImg', JSON.stringify(_0x6f21d1));
      localStorage.setItem("watchingTitle", JSON.stringify(_0x2029e0));
      document.getElementsByClassName('watchingadd')[0x0].setAttribute("class", "watchingadd blue");
      setTimeout(function () {
        document.getElementsByClassName("watchingadd")[0x0].setAttribute("class", "watchingadd");
      }, 0xfa0);
    }
  } catch (_0x48ba7d) {}
}
function laterList() {
  try {
    var _0x541ab1 = [];
    var _0x8372b0 = [];
    var _0x49b1cc = [];
    var _0x1c5473 = 0x0;
    var _0x2f1c0f = window.location.href;
    try {
      if (null !== JSON.parse(localStorage.getItem("laterLinks"))) {
        _0x541ab1 = JSON.parse(localStorage.getItem('laterLinks'));
        _0x8372b0 = JSON.parse(localStorage.getItem("laterImg"));
        _0x49b1cc = JSON.parse(localStorage.getItem("laterTitle"));
      }
    } catch (_0x48caa2) {}
    for (var _0x44ea66 = 0x0; _0x44ea66 < _0x541ab1.length; _0x44ea66++) {
      if (_0x541ab1[_0x44ea66] == _0x2f1c0f) {
        _0x1c5473 = 0x1;
      }
    }
    if (0x1 == _0x1c5473) {
      warrninngadd();
    } else {
      _0x541ab1[_0x541ab1.length] = _0x2f1c0f;
      _0x8372b0[_0x541ab1.length] = document.getElementById('poster').getElementsByTagName("img")[0x0].getAttribute("src");
      _0x49b1cc[_0x541ab1.length] = document.getElementById("or_name").innerHTML;
      localStorage.setItem('laterLinks', JSON.stringify(_0x541ab1));
      localStorage.setItem('laterImg', JSON.stringify(_0x8372b0));
      localStorage.setItem("laterTitle", JSON.stringify(_0x49b1cc));
      document.getElementsByClassName("lateradd")[0x0].setAttribute("class", "lateradd blue");
      setTimeout(function () {
        document.getElementsByClassName("lateradd")[0x0].setAttribute('class', "lateradd");
      }, 0xfa0);
    }
  } catch (_0x539de8) {}
}
var testSpeach = 0x0;
var tempspeach = 0x0;
var tempspeach3 = 0x0;
var checkbutto = 0x0;
var toolup = 0x0;
var fullscreenheight = 0x0;
try {
  testSpeach = localStorage.getItem("testSpeach");
} catch (_0x5b30ef) {}
function boxguide() {
  document.getElementsByClassName('detectmouse1')[0x0].setAttribute("class", "detectmouse1 boxguide");
  document.getElementsByClassName("detectmouse1")[0x0].innerHTML = "Ø£Ø¶ØºØ· Ø¹Ù„ÙŠ Ù‡Ø°Ù‡ Ø§Ù„Ù…Ø³Ø§Ø­Ø© Ù„ØªØ¸Ù‡Ø± Ø£Ø²Ø±Ø§Ø± Ø§Ù„Ù…Ø´ØºÙ„ Ø§Ù„ØªÙØ§Ø¹Ù„ÙŠ";
  setTimeout(function () {
    document.getElementsByClassName("detectmouse1")[0x0].setAttribute("class", "detectmouse1");
    document.getElementsByClassName("detectmouse1")[0x0].innerHTML = '';
  }, 0x1770);
}
function detectmouse1() {
  toolup = 0x1;
  document.getElementsByClassName('fullscream')[0x0].setAttribute('style', "background-image:url(https://1.bp.blogspot.com/-IKE7-Tz7DQA/YXvVKyMVc1I/AAAAAAAADGw/Nn7jxna-hPsbvD8MKxujaSGmmayjMm-kQCLcBGAsYHQ/s50/fullscreen%25281%2529.png);background-size: contain; background-repeat: no-repeat; border-radius: 0.5em;opacity: 1;");
  document.getElementsByClassName("NextEp")[0x0].setAttribute('style', "position: absolute;height: 100px;left: 0;top: 130px;z-index: 99;border: 0;width: 111px;background-color: #333;border-radius: 0.4em;text-align: center;color: white;font-size: 109%;padding-top: 37px;opacity: 1 !important;transition: 1s;");
  document.getElementsByClassName("ShowEp")[0x0].setAttribute("style", "display: block;z-index: 99;transition: 1s;");
  document.getElementsByClassName("showServ")[0x0].setAttribute("style", "display: block;z-index: 99;transition: 1s;");
  document.getElementsByClassName("detectmouse2")[0x0].setAttribute("style", "display: block;width: 100%;height: 100%;position: absolute;");
  document.getElementsByClassName('detectmouse1')[0x0].setAttribute('style', "display: none;");
}
function detectmouse2() {
  checkbutto = 0x0;
  toolup = 0x0;
  document.getElementsByClassName("fullscream")[0x0].setAttribute("style", "display: none;");
  document.getElementsByClassName("NextEp")[0x0].setAttribute("style", "display: none;transition: 1s;");
  document.getElementsByClassName('ShowEp')[0x0].setAttribute("style", "display: none;transition: 1s;");
  document.getElementsByClassName("showServ")[0x0].setAttribute("style", "display: none;transition: 1s;");
  document.getElementsByClassName("detectmouse2")[0x0].setAttribute("style", "display: none;");
  document.getElementsByClassName("detectmouse1")[0x0].setAttribute("style", "left:0;display:block;width: 85%;height: 50px;position: absolute;");
  document.getElementById("ServerList1").setAttribute("style", "position: absolute; z-index: 99; width: 100%; top: -400px;  left: 0;transition: 1s;");
  document.getElementById("EpList1").setAttribute("style", "position: absolute; height: 65%; right: -400px; top: 0; z-index: 9;transition: 1s;");
  document.getElementsByClassName('showServ')[0x0].innerHTML = "Ø£Ø¸Ù‡Ø± Ø§Ù„Ø³ÙŠØ±ÙØ±Ø§Øª";
  document.getElementsByClassName("ShowEp")[0x0].innerHTML = "Ø£Ø¸Ù‡Ø± Ø§Ù„Ø­Ù„Ù‚Ø§Øª";
}
function showServ() {
  checkbutto = 0x1;
  if ("Ø£Ø®ÙÙŠ Ø§Ù„Ø­Ù„Ù‚Ø§Øª" == document.getElementsByClassName("ShowEp")[0x0].innerHTML) {
    document.getElementById("ServerList1").setAttribute("style", "position: absolute; z-index: 99999; width: 85%; top: 0px;  left: 0;transition: 1s;");
  } else {
    document.getElementById('ServerList1').setAttribute("style", "position: absolute; z-index: 99999; width: 100%; top: 0px;  left: 0;transition: 1s;");
  }
  document.getElementsByClassName("showServ")[0x0].setAttribute('style', "display: block;z-index: 9;transition: 1s;top:97px;");
  document.getElementsByClassName("showServ")[0x0].innerHTML = "Ø£Ø®ÙÙŠ Ø§Ù„Ø³ÙŠØ±ÙØ±Ø§Øª";
  document.getElementsByClassName("detectmouse2")[0x0].setAttribute("style", "z-index: 99;display: block;width: 100%;height: 100%;position: absolute;");
}
function ShowEp() {
  checkbutto = 0x1;
  if ("Ø£Ø®ÙÙŠ Ø§Ù„Ø³ÙŠØ±ÙØ±Ø§Øª" == document.getElementsByClassName('showServ')[0x0].innerHTML) {
    document.getElementById("ServerList1").setAttribute("style", "position: absolute; z-index: 99999; width: 85%; top: 0px;  left: 0;transition: 1s;");
  }
  document.getElementById("EpList1").setAttribute("style", "position: absolute; height: 100%; right: 0px; top: 0; z-index:9999;transition: 1s;");
  document.getElementsByClassName('ShowEp')[0x0].setAttribute('style', "display: block;z-index: 9;transition: 1s;right: 16%;");
  document.getElementsByClassName("ShowEp")[0x0].innerHTML = "Ø£Ø®ÙÙŠ Ø§Ù„Ø­Ù„Ù‚Ø§Øª";
  document.getElementsByClassName("detectmouse2")[0x0].setAttribute("style", "z-index: 99;display: block;width: 100%;height: 100%;position: absolute;");
}
function canclespeach() {
  localStorage.setItem("testSpeach", 0x1);
  document.getElementsByClassName("box")[0x0].setAttribute("style", "display:none;");
}
function hidBBox3() {
  document.getElementsByClassName("box3")[0x0].setAttribute("style", "display:none;");
  document.getElementsByClassName("NextEp")[0x0].setAttribute("onmouseover", '');
  document.getElementById("EpList1").setAttribute('onmouseover', "hidBBox4()");
  document.getElementById("lightsVideo").innerHTML += "<div class='box4 sb2'>Ø­Ø±Ùƒ Ø³Ù‡Ù… Ø§Ù„ÙØ£Ø±Ø© Ù‡Ù†Ø§ Ù„ØªØ¸Ù‡Ø± Ø§Ù„Ø­Ù„Ù‚Ø§Øª</div>";
}
function hidBBox4() {
  document.getElementsByClassName("box4")[0x0].setAttribute('style', "display:none;");
  document.getElementById("EpList1").setAttribute("onmouseover", '');
  document.getElementById('ServerList1').setAttribute("onmouseover", "hidBBox5()");
  document.getElementById('lightsVideo').innerHTML += "<div  class='box5 sb5'>Ø­Ø±Ùƒ Ø³Ù‡Ù… Ø§Ù„ÙØ£Ø±Ø© Ù‡Ù†Ø§ Ù„ØªØ¸Ù‡Ø± Ø³ÙŠØ±ÙØ±Ø§Øª Ø§Ù„Ù…Ø´Ø§Ù‡Ø¯Ø©</div>";
}
function hidBBox5() {
  document.getElementsByClassName("box5")[0x0].setAttribute('style', "display:none;");
  document.getElementById("ServerList1").setAttribute("onmouseover", '');
  document.getElementsByClassName("fullscream")[0x0].setAttribute('onmouseover', "hidBBox6()");
  document.getElementById("lightsVideo").innerHTML += "<div class='box6 sb6'>Ø­Ø±Ùƒ Ø³Ù‡Ù… Ø§Ù„ÙØ£Ø±Ø© Ù‡Ù†Ø§ Ù„ÙŠØ¸Ù‡Ø± Ø²Ø± ØªØµØºÙŠØ± Ø§Ù„Ø´Ø§Ø´Ø©</div>";
}
function hidBBox6() {
  document.getElementsByClassName("box6")[0x0].setAttribute("style", "display:none;");
  try {
    document.getElementsByClassName('box6')[0x1].setAttribute("style", "display:none;");
  } catch (_0x1c75b4) {}
  try {
    document.getElementsByClassName("box6")[0x2].setAttribute("style", "display:none;");
  } catch (_0x521886) {}
  try {
    document.getElementsByClassName("box6")[0x3].setAttribute("style", "display:none;");
  } catch (_0x1ea091) {}
}
function hidBBox8() {
  document.getElementsByClassName("detectmouse1")[0x0].setAttribute('style', "left:0;display:block;width: 85%;height: 50px;position: absolute;");
  document.getElementsByClassName('box8')[0x0].setAttribute("style", "display:none;");
  document.getElementsByClassName("fullscream")[0x0].setAttribute("onclick", 'exitfullmode()');
  if (0x1 != tempspeach3) {
    document.getElementsByClassName('fullscream')[0x0].setAttribute('onclick', "exitfullmode(),hidBBox6()");
    tempspeach3 = 0x1;
    document.getElementById('lightsVideo').innerHTML += "<div class='box6 sb6'>Ø£Ø¶ØºØ· Ù‡Ù†Ø§ Ù„ØªØµØºÙŠØ± Ø§Ù„Ø´Ø§Ø´Ø©</div>";
  }
}
function gofullmode() {
  try {
    cancleFullbrowsermode();
  } catch (_0x4abac8) {}
  if ('1' != testSpeach && 0x0 != tempspeach) {
    tempspeach = 0x1;
    testSpeach = '1';
    if (0x0 == isItMobile) {
      document.getElementsByClassName('box2')[0x0].setAttribute("style", 'display:none;');
      document.getElementsByClassName("box3")[0x0].setAttribute('style', '');
      document.getElementsByClassName("NextEp")[0x0].setAttribute("onmouseover", "hidBBox3()");
    } else {
      document.getElementsByClassName('box2')[0x0].setAttribute("style", "display:none;");
      document.getElementsByClassName("box8")[0x0].setAttribute('style', '');
    }
  }
  if (document.querySelector("#PlayerBody12").requestFullscreen) {
    document.querySelector("#PlayerBody12").requestFullscreen();
  } else if (document.querySelector("#PlayerBody12").webkitRequestFullscreen) {
    document.querySelector("#PlayerBody12").webkitRequestFullscreen();
  } else if (document.querySelector('#PlayerBody12').msRequestFullscreen) {
    document.querySelector("#PlayerBody12").msRequestFullscreen();
  }
  if (0x1 == isItMobile) {
    screen.orientation.lock('landscape-primary');
  }
  setFullStyle();
  getdivHieght();
  fullscreenheight = document.getElementsByClassName('divv2_1')[0x0].clientHeight;
  document.getElementsByClassName('fullscream')[0x0].setAttribute('onclick', "exitfullmode()");
  if (0x1 == isItMobile) {
    document.getElementsByClassName("NextEp")[0x0].setAttribute("style", "display:none;");
  }
}
function exitfullmode() {
  if (document.exitFullscreen) {
    document.exitFullscreen();
  } else if (document.webkitExitFullscreen) {
    document.webkitExitFullscreen();
  } else if (document.msExitFullscreen) {
    document.msExitFullscreen();
  }
  if (0x1 == isItMobile) {
    screen.orientation.unlock();
  }
  detectmouse2();
  cancelFullStyle();
  document.getElementsByClassName("fullscream")[0x0].setAttribute("onclick", 'gofullmode()');
}
function Player() {
  if (0x0 == isItMobile) {
    document.getElementsByClassName('NextEp')[0x0].setAttribute("style", "position: absolute;height: 66%;left: 0;z-index: 9;border: 0;width: 12%;background-color: #333;border-radius: 0.4em;text-align: center;color: white;font-size: 109%;padding-top: 17%;");
  } else {
    document.getElementsByClassName("NextEp")[0x0].setAttribute('style', "position: absolute;height: 100px;left: 0;top: 130px;z-index: 9;border: 0;width: 111px;background-color: #333;border-radius: 0.4em;text-align: center;color: white;font-size: 109%;padding-top: 37px;");
  }
  document.getElementsByClassName('fullscream')[0x0].setAttribute("style", '');
}
if (null != document.getElementById('PlayerBody12')) {
  if ('1' == testSpeach) {
    if (0x0 == isItMobile) {
      document.getElementById('lightsVideo').innerHTML += "<div class='toolbar'><div class='toolbartop1100'><div style='display:none;' onclick='gofullbrowsermode()' class='fullbrowserscream'></div><div style='display:none' onclick='gofullmode()' class='fullscream'></div></div><div class='toolbarbottom'><div id='activeplayer' onclick='activatePlayer()'>ØªÙØ¹ÙŠÙ„ Ù…Ø´ØºÙ„ Ø§Ù†Ù…ÙŠ Ø¯Ø§Ø± Ø§Ù„ØªÙØ§Ø¹Ù„ÙŠ</div></div></div></div><div style='display: none;width: 85%;height: 100%;position: absolute;' class='detectmouse1' onclick='detectmouse1()'></div><div style='display: none;width: 100%;height: 100%;position: absolute;' class='detectmouse2' onclick='detectmouse2()'></div><div onclick='showServ()' class='showServ' style='display: none;'>Ø£Ø¸Ù‡Ø± Ø§Ù„Ø³ÙŠØ±ÙØ±Ø§Øª</div><div onclick='ShowEp()' class='ShowEp' style='display: none;'>Ø£Ø¸Ù‡Ø± Ø§Ù„Ø­Ù„Ù‚Ø§Øª</div>";
    } else {
      document.getElementById("lightsVideo").innerHTML += "<div class='toolbar'><div class='toolbartop'><div style='display:none' onclick='gofullmode()' class='fullscream'></div></div><div class='toolbarbottom'><div id='activeplayer' onclick='activatePlayer()'>ØªÙØ¹ÙŠÙ„ Ù…Ø´ØºÙ„ Ø§Ù†Ù…ÙŠ Ø¯Ø§Ø± Ø§Ù„ØªÙØ§Ø¹Ù„ÙŠ</div></div></div></div><div style='display: none;width: 85%;height: 100%;position: absolute;' class='detectmouse1' onclick='detectmouse1()'></div><div style='display: none;width: 100%;height: 100%;position: absolute;' class='detectmouse2' onclick='detectmouse2()'></div><div onclick='showServ()' class='showServ' style='display: none;'>Ø£Ø¸Ù‡Ø± Ø§Ù„Ø³ÙŠØ±ÙØ±Ø§Øª</div><div onclick='ShowEp()' class='ShowEp' style='display: none;'>Ø£Ø¸Ù‡Ø± Ø§Ù„Ø­Ù„Ù‚Ø§Øª</div>";
    }
  } else {
    tempspeach = 0x1;
  }
  document.getElementById("lightsVideo").innerHTML += "<div  id='IDSB2'  class='CSB NextEp scree1100' style=''>Ø§Ù„Ø­Ù„Ù‚Ø© Ø§Ù„ØªØ§Ù„ÙŠØ©</div>";
}
var playeActive = 0x0;
function activatePlayer() {
  try {
    if ('1' != testSpeach) {
      canclespeach();
    }
    playeActive = 0x1;
    localStorage.setItem("playeActive", playeActive);
    Player();
    document.getElementById("activeplayer").setAttribute("onclick", 'deActivatePlayer()');
    document.getElementById("activeplayer").setAttribute("style", "position: absolute; top: 0.3em;");
    document.getElementsByClassName('fullscream')[0x0].setAttribute("style", "display:block;");
    try {
      document.getElementsByClassName("fullbrowserscream")[0x0].setAttribute('style', 'display:block;');
    } catch (_0x5b8a8e) {}
    document.getElementById("activeplayer").innerHTML = "ØªØ¹Ø·ÙŠÙ„ Ù…Ø´ØºÙ„ Ø§Ù†Ù…ÙŠ Ø¯Ø§Ø± Ø§Ù„ØªÙØ§Ø¹Ù„ÙŠ";
    document.getElementById("activeplayer").setAttribute("style", "background-color:#e53637;");
    document.getElementsByClassName("newFrame")[0x0].removeAttribute('allowfullscreen');
    var _0x1a81e7 = document.getElementsByClassName("divv2_1")[0x0].innerHTML;
    document.getElementsByClassName("divv2_1")[0x0].innerHTML = _0x1a81e7;
  } catch (_0x4f0f2b) {}
}
function deActivatePlayer() {
  try {
    playeActive = 0x0;
    try {
      document.getElementsByClassName("newFrame")[0x0].setAttribute("allowfullscreen", "''");
    } catch (_0x5f356b) {}
    var _0x3e4bfe = document.getElementsByClassName("divv2_1")[0x0].innerHTML;
    document.getElementsByClassName("divv2_1")[0x0].innerHTML = _0x3e4bfe;
    localStorage.setItem("playeActive", playeActive);
    document.getElementsByClassName('fullscream')[0x0].setAttribute("style", "display:none;");
    try {
      document.getElementsByClassName("fullbrowserscream")[0x0].setAttribute("style", 'display:none;');
    } catch (_0x180861) {}
    document.getElementById('activeplayer').setAttribute("onclick", "activatePlayer()");
    document.getElementById("activeplayer").setAttribute("style", '');
    document.getElementById('activeplayer').innerHTML = "ØªÙØ¹ÙŠÙ„ Ù…Ø´ØºÙ„ Ø§Ù†Ù…ÙŠ Ø¯Ø§Ø± Ø§Ù„ØªÙØ§Ø¹Ù„ÙŠ";
  } catch (_0x19e190) {}
}
if ('1' == (playeActive = localStorage.getItem("playeActive"))) {
  ScreenMode = '';
  activatePlayer();
} else if ('0' == playeActive) {
  deActivatePlayer();
}
var checkfullscreem = 0x0;
function setFullStyle() {
  checkfullscreem = 0x1;
  ScreenMode = '';
  if (0x0 != addisup) {
    document.getElementsByClassName('adcon')[0x0].setAttribute('style', "position: absolute;height: 100%;width: 100%;top: 0px;left: 0px;");
  }
  if (0x0 == isItMobile) {
    try {
      document.getElementsByClassName("toolbartop1100")[0x0].setAttribute("style", "opacity:0;");
    } catch (_0x549911) {}
    document.getElementsByClassName('NextEp')[0x0].setAttribute("style", "position: absolute;height: 66%;left: 0;z-index: 9;border: 0;width: 12%;background-color: #333;border-radius: 0.4em;text-align: center;color: white;font-size: 109%;padding-top: 17%;");
    document.getElementById("PlayerBody11").setAttribute("style", "padding-bottom: 0; height: 100%;");
    document.getElementById("ServerList1").setAttribute("style", "position: absolute; z-index: 99; width: 85%; top: 0; opacity: 0; left: 0;");
    document.getElementById("EpList1").setAttribute('style', "position: absolute; height: 65%; right: 0; top: 0; z-index: 9; opacity: 0;");
    document.getElementsByClassName("fullscream")[0x0].setAttribute("style", "background-image:url(https://1.bp.blogspot.com/-IKE7-Tz7DQA/YXvVKyMVc1I/AAAAAAAADGw/Nn7jxna-hPsbvD8MKxujaSGmmayjMm-kQCLcBGAsYHQ/s50/fullscreen%25281%2529.png);background-size: contain; background-repeat: no-repeat; border-radius: 0.5em;opacity: 0;");
  } else {
    document.getElementById('PlayerBody11').setAttribute("style", "padding-bottom: 0; height: 100%;");
    document.getElementsByClassName("fullscream")[0x0].setAttribute("style", "display: none;");
    if (0x0 == checkbutto) {
      if (0x1 == toolup) {
        document.getElementsByClassName("NextEp")[0x0].setAttribute('style', "position: absolute;height: 100px;left: 0;top: 130px;z-index: 9;border: 0;width: 111px;background-color: #333;border-radius: 0.4em;text-align: center;color: white;font-size: 109%;padding-top: 37px;opacity: 1;");
      }
      document.getElementById("ServerList1").setAttribute("style", "position: absolute; z-index: 99; width: 100%; top: -400px;  left: 0;");
      document.getElementById("EpList1").setAttribute('style', "position: absolute; height: 65%; right: -400px; top: 0; z-index: 9;");
      document.getElementsByClassName("detectmouse1")[0x0].setAttribute("style", "left:0;display:block;width: 85%;height: 50px;position: absolute;");
      boxguide();
    }
  }
  document.getElementsByClassName('NextEp')[0x0].setAttribute("class", "CSB NextEp");
  document.getElementById("lightsVideo").setAttribute('style', "width: 100%;");
  document.getElementsByClassName('divv2_1')[0x0].setAttribute('style', "width: 100%; height: 100%;");
  document.getElementsByClassName("toolbar")[0x0].setAttribute('style', "width: 100%; top: 100%;");
}
function cancelFullStyle() {
  checkbutto = 0x0;
  if (0x1 == checkfullscreem) {
    checkfullscreem = 0x0;
    ScreenMode = "allowfullscreen=''";
    document.getElementsByClassName("NextEp")[0x0].setAttribute("style", "position: absolute;height: 66%;left: 0;z-index: 9;border: 0;width: 12%;background-color: #333;border-radius: 0.4em;text-align: center;color: white;font-size: 109%;padding-top: 17%;");
    document.getElementById("PlayerBody11").setAttribute("style", '');
    document.getElementById('ServerList1').setAttribute('style', '');
    document.getElementById("lightsVideo").setAttribute('style', '');
    document.getElementById('EpList1').setAttribute("style", '');
    document.getElementsByClassName("divv2_1")[0x0].setAttribute("style", '');
    document.getElementsByClassName('toolbar')[0x0].setAttribute("style", '');
    document.getElementsByClassName("fullscream")[0x0].setAttribute("style", '');
    document.getElementsByClassName("detectmouse1")[0x0].setAttribute('style', "display:none;");
    document.getElementsByClassName("detectmouse2")[0x0].setAttribute("style", "display:none;");
    document.getElementsByClassName("showServ")[0x0].setAttribute("style", "display:none;");
    document.getElementsByClassName('ShowEp')[0x0].setAttribute("style", 'display:none;');
    document.getElementsByClassName("NextEp")[0x0].setAttribute('class', "CSB NextEp scree1100");
    try {
      document.getElementsByClassName("toolbartop1100")[0x0].setAttribute('style', 'opacity:0;');
    } catch (_0x5099c0) {}
  }
}
function getdivHieght() {
  if (0x1 == checkfullscreem) {
    setTimeout(getdivHieght, 0x3e8);
    if (document.getElementsByClassName("divv2_1")[0x0].clientHeight < fullscreenheight) {
      exitfullmode();
    }
  }
}
document.addEventListener("keydown", function (_0x578e23) {
  if (0x1b == _0x578e23.which) {
    cancelFullStyle();
  }
});
var fullBrowserActive = 0x0;
function gofullbrowsermode() {
  cancelFullStyle();
  exitfullmode();
  fullBrowserActive = 0x1;
  document.getElementsByClassName('fullscream')[0x0].setAttribute("style", '');
  document.getElementById("EpList1").setAttribute("style", '');
  document.getElementById("Alpha1").setAttribute("style", "position: fixed; top: 0; right: 0; background: #0b0c2a; z-index: 10000000000000000; margin: 0; padding: 0;width: 100%;height: 100%;");
  document.getElementById("ServerList1").setAttribute("style", "display: none;");
  document.getElementsByClassName("fullbrowserscream")[0x0].setAttribute("onclick", "cancleFullbrowsermode()");
  document.getElementsByClassName('toolbartop1100')[0x0].setAttribute('style', 'opacity:0;');
}
function cancleFullbrowsermode() {
  fullBrowserActive = 0x0;
  document.getElementById("Alpha1").setAttribute("style", '');
  document.getElementById("ServerList1").setAttribute('style', '');
  document.getElementsByClassName("fullbrowserscream")[0x0].setAttribute('onclick', 'gofullbrowsermode()');
  document.getElementsByClassName('toolbartop1100')[0x0].setAttribute("style", '');
}
var timerad = 0x4;
var addisup = 0x0;
function inVideoAD() {}
function startad() {}
function skipTimer() {
  document.getElementsByClassName('skipad')[0x0].innerHTML = "ØªØ®Ø·ÙŠ Ø§Ù„Ø¥Ø¹Ù„Ø§Ù† " + timerad + " ";
  if (0x0 != timerad) {
    cleartimerad = setTimeout(function () {
      timerad--;
      skipTimer();
    }, 0x7d0);
  } else {
    document.getElementsByClassName("skipad")[0x0].setAttribute("onclick", "videoAdRemove()");
    timerad = 0x4;
  }
}
function videoAdRemove() {
  addisup = 0x0;
  document.getElementsByClassName("adcon")[0x0].innerHTML = '';
  document.getElementsByClassName("adcon")[0x0].setAttribute('style', 'display:none;');
}
if (null != document.getElementById('lightsVideo')) {
  document.getElementById('lightsVideo').innerHTML += "<div onclick='startad()' class='adcon'></div>";
}