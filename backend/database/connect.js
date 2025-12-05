const fs = require('fs');
const pg = require('pg');
const url = require('url');

const config = {
    user: "avnadmin",
    password: "AVNS_ZlYzqiMZyfoUciOPd-u",
    host: "pg-8799adc-dts-challenge.f.aivencloud.com",
    port: 14960,
    database: "defaultdb",
    ssl: {
        rejectUnauthorized: true,
        ca: `-----BEGIN CERTIFICATE-----
MIIEUDCCArigAwIBAgIUGVlC+jUVENnxWik9BS1vipYbxU4wDQYJKoZIhvcNAQEM
BQAwQDE+MDwGA1UEAww1MmIwNDNiYTItZTY3OC00YzczLWI0ODQtODlmOGJhYjk5
NmEwIEdFTiAxIFByb2plY3QgQ0EwHhcNMjUxMjA1MTIyMTEyWhcNMzUxMjAzMTIy
MTEyWjBAMT4wPAYDVQQDDDUyYjA0M2JhMi1lNjc4LTRjNzMtYjQ4NC04OWY4YmFi
OTk2YTAgR0VOIDEgUHJvamVjdCBDQTCCAaIwDQYJKoZIhvcNAQEBBQADggGPADCC
AYoCggGBAM5Ls1e15aVgNWQEM1z7M3CZboS1/IMSPw7vlbZ0VyfsvW52BnLhTMDR
4hpyBxZoT81fot2yodrwfu5q7VY+OKNNpphZHMOKfc/K+WziqhU1GVYtd2pcoq0z
C/vS+t/TA+il4R2ggNg3KcIyE6cUOvaDwhXwoKhi0cre+lrfceZdRhg5VmOcooXz
93CVCXWy7bSCOfSDrinHiU/0Nj7z2H36Emawx9QIAnKw8akBotGnu4k6czJpsO48
KrXwr5J7yEXWmnte4FIrnk9jqCvevVHISMk6KdNexkH/9RjpnoS5jJ9jRWUHD1LN
riPxuTwlvaxeMTls1IIpRffos6eASeOnce0vQEdIKM3zBFFhR6q2lprv/9QTj2vn
bTcS64E4DQPgrFpsv2X/ORqcwxrfn81pCmKqfnSLdeRNRYLBSpAHudqjwuCqKh8X
mI8hSqBg19iSnNR+QIg1jWAhgUew05KbD3yLftdcKkHUgeqMJ1TizD4XClZc1H5q
ybqo+49jrwIDAQABo0IwQDAdBgNVHQ4EFgQU5WpjZ7SK6XVRyCILQ2rlUWFqo3Yw
EgYDVR0TAQH/BAgwBgEB/wIBADALBgNVHQ8EBAMCAQYwDQYJKoZIhvcNAQEMBQAD
ggGBACNFZxe26xmtrCpA4UO8SvCr9qB/C43b6ZR56bZNeWYedHihogcwLhWlSifj
JydmKj1/Xc9Ly/76r26wk1JsvfVDR7ayZsUQatr7uOsb0bS7UsZE51v/3RydNAjf
iLnYL09ml77Ae5uVU+sxwoqTpigHgXIQcLHAYrjQ5YeGx/uZG/+hbuZaXeBFxvUl
D22Xz+QtnMB5KEKX7YVXLqL5fD2jAbdpgS0j2JneHUKtLU3IkWljGJo8rRf4Gaaa
X04Ju8S9NQCTlIJzHVdF7KWDJQQwBHSocgQVvM0bUac8gDmWn+RSUWPSzYVSURUc
C9ByZtxp3WzBo165iWIp88DFyhcALzaK7jlHQDuEiESLRnGv7D9YyKf4RcfhQWz5
3yh1xiv25S4HakACRBpmrFJ86zkoqDkISkng2WJa+B0be74mLPE3zu4gyoZQ8w58
jCGRRru6uhYLCU648nSdmKOpkR593h5NwjgqI4puFncqCviF1BIcqqJxFgzkuuSV
bIIr+g==
-----END CERTIFICATE-----`,
    },
};

const client = new pg.Client(config);
client.connect(function (err) {
    if (err)
        throw err;
    client.query("SELECT VERSION()", [], function (err, result) {
        if (err)
            throw err;

        console.log(result.rows[0].version);
        client.end(function (err) {
            if (err)
                throw err;
        });
    });
});

module.exports = client;