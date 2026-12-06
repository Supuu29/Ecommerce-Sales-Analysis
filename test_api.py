import requests

base_url = "http://127.0.0.1:5000"

apis = [
    "/api/health",
    "/api/sales",
    "/api/orders",
    "/api/customers",
    "/api/payments",
    "/api/payment-count",
    "/api/products",
    "/api/reviews",
    "/api/delivery"
]

for api in apis:
    response = requests.get(base_url + api)
    print(api, response.status_code)