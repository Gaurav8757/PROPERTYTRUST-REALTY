/* SmtpJS.com - v3.0.0 (Customized for CORS Bypass) */
var Email = {
    send: function (a) {
        return new Promise(function (n, e) {
            a.nocache = Math.floor(1e6 * Math.random() + 1);
            a.Action = "Send";
            var t = "Action=" + a.Action + "&nocache=" + a.nocache;
            for (var r in a) {
                if ("Action" != r && "nocache" != r) t += "&" + r + "=" + encodeURIComponent(a[r]);
            }

            // Using fetch instead of XMLHttpRequest as it's sometimes handled differently by ad-blockers
            fetch("https://smtpjs.com/v1/smtp.aspx", {
                method: "POST",
                headers: {
                    "Content-Type": "application/x-www-form-urlencoded"
                },
                body: t,
                mode: 'cors' // Explicitly set cors mode
            })
                .then(response => response.text())
                .then(data => n(data))
                .catch(error => {
                    console.error("Fetch Error (Ad-blocker suspected):", error);
                    // Fallback to XMLHttpRequest if fetch is blocked
                    Email.ajaxPost("https://smtpjs.com/v1/smtp.aspx", t, function (res) { n(res) });
                });
        });
    },
    ajaxPost: function (e, n, t) {
        var a = Email.createCORSRequest("POST", e);
        if (a) {
            a.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
            a.onload = function () { t(a.responseText); };
            a.send(n);
        }
    },
    createCORSRequest: function (e, n) {
        var t = new XMLHttpRequest;
        if ("withCredentials" in t) {
            t.open(e, n, !0);
        } else if (typeof XDomainRequest != "undefined") {
            t = new XDomainRequest;
            t.open(e, n);
        } else {
            t = null;
        }
        return t;
    }
};
