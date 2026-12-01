# Store Service Stub

## API Specs

- [API Spec V1](API-Spec-V1.md)
- [API Spec V1 (XML)](API-Spec-V1-XML.md)
- [API Spec V2](API-Spec-V2.md)
- [Newman](Newman.md)

## Prerequisite

- Node.js

  [Download](https://nodejs.org/en/download/) and Install

- Mountebank

```sh
npm install -g mountebank
```

## Commands

- Start Stub

```sh
mb start --configfile store-service.json --allowInjection &
```

- Stop Stub

```sh
mb stop
```

- Restart Stub

```sh
mb restart --configfile store-service.json --allowInjection &
```

## Test Stub

- Product List

```sh
curl -i -X GET localhost:8000/api/v1/product --header 'Accept: application/json'
```

- Product Detail #1

```sh
curl -i -X GET localhost:8000/api/v1/product/1  --header 'Accept: application/json'
```

- Product Detail #2

```sh
curl -i -X GET localhost:8000/api/v1/product/2  --header 'Accept: application/json'
```

- Order Product

```sh
curl -i -X POST localhost:8000/api/v1/order --header 'Accept: application/json' --header 'Content-Type: application/json' -d '{
        "cart":[
                {
                        "product_id": 2,
                        "quantity": 1
                }
        ],
        "shipping_method": "Kerry",
        "shipping_address": "405/37 ถ.มหิดล",
        "shipping_sub_district": "ท่าศาลา",
        "shipping_district": "เมือง",
        "shipping_province": "เชียงใหม่",
        "shipping_zip_code": "50000",
        "recipient_name": "ณัฐญา ชุติบุตร",
        "recipient_phone_number": "0970809292"
}'
```

- Confirm Payment

```sh
curl -i -X POST localhost:8000/api/v1/confirmPayment --header 'Accept: application/json' --header 'Content-Type: application/json' -d '{
        "order_id": 8004359104,
        "payment_type": "credit",
        "type": "visa",
        "card_number": "4719700591590995",
        "cvv": "752",
        "expired_month": 7,
        "expired_year": 20,
        "card_name": "Karnwat Wongudom",
        "total_price": 14.95
}'
```

## Run with Docker

```sh
docker compose up -d     # Caddy on https://localhost, stub on 127.0.0.1:8000
docker compose down
```

## Deploy (e.g. DigitalOcean droplet)

1. Pick an address: `<ip-with-dashes>.sslip.io` (no DNS needed) or your own domain with its DNS `A` record pointing at the server.
2. On the server, install Docker and open the firewall:

   ```sh
   curl -fsSL https://get.docker.com | sh
   ufw allow OpenSSH && ufw allow 80,443/tcp && ufw allow 443/udp && ufw enable
   ```

3. Clone, set the domain, and start:

   ```sh
   git clone https://github.com/boyone/store-service-stub.git && cd store-service-stub
   cp .env.example .env     # set DOMAIN (sslip.io or your own domain)
   docker compose up -d
   docker compose logs -f api-gateway   # wait for "certificate obtained successfully"
   ```

4. Update later with `git pull && docker compose up -d`.

The stub's port `8000` is bound to `127.0.0.1` only, so it's not reachable from the internet; all public traffic goes through Caddy. TLS certificates persist in the `caddy_data` volume.
