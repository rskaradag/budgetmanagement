"""Flask app — Budget Management Portal."""
import os
import urllib.request
import urllib.error
import json as _json

from flask import Flask, jsonify, request, render_template, abort
from models import (
    db, MortgageConfig, MortgagePhase, Asset, Income, Expense, Debt,
    VeldhovenConfig, VeldhovenOption
)

TWELVE_DATA_API_KEY = 'd117fb4588444e3b8c1d0b646dd7fbea'


def create_app():
    app = Flask(__name__, template_folder='templates', static_folder='static')
    base_dir = os.path.abspath(os.path.dirname(__file__))
    app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///' + os.path.join(base_dir, 'budget.db')
    app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
    db.init_app(app)
    return app


app = create_app()


# ── helpers ──────────────────────────────────────────────────────────────────

def _get_mortgage():
    mc = MortgageConfig.query.first()
    if not mc:
        return {}
    d = mc.to_dict()
    d['phases'] = [p.to_dict() for p in MortgagePhase.query.order_by(MortgagePhase.sort_order).all()]
    return d


def _get_veldhoven():
    vc = VeldhovenConfig.query.first()
    if not vc:
        return None
    d = vc.to_dict()
    d['options'] = [o.to_dict() for o in VeldhovenOption.query.order_by(VeldhovenOption.id).all()]
    return d


# ── routes ────────────────────────────────────────────────────────────────────

@app.route('/')
def index():
    return render_template('index.html')


@app.route('/api/data')
def api_data():
    return jsonify({
        'assets':   [a.to_dict() for a in Asset.query.order_by(Asset.id).all()],
        'income':   [i.to_dict() for i in Income.query.order_by(Income.id).all()],
        'expenses': [e.to_dict() for e in Expense.query.order_by(Expense.id).all()],
        'debts':    [d.to_dict() for d in Debt.query.order_by(Debt.id).all()],
        'mortgage': _get_mortgage(),
        'veldhoven': _get_veldhoven(),
    })


# ── Assets ────────────────────────────────────────────────────────────────────

@app.route('/api/assets', methods=['POST'])
def add_asset():
    data = request.get_json(force=True)
    a = Asset(
        type=data['type'],
        name=data['name'],
        symbol=data.get('symbol', ''),
        quantity=float(data.get('quantity', 1)),
        unit_price=float(data['unitPrice']),
        purchase_price=float(data.get('purchasePrice', data['unitPrice'])),
        currency=data.get('currency', 'EUR'),
        last_updated=data.get('lastUpdated', 'manual'),
    )
    db.session.add(a)
    db.session.commit()
    return jsonify(a.to_dict()), 201


@app.route('/api/assets/<int:asset_id>', methods=['PUT'])
def update_asset(asset_id):
    a = Asset.query.get_or_404(asset_id)
    data = request.get_json(force=True)
    if 'type' in data:          a.type           = data['type']
    if 'name' in data:          a.name           = data['name']
    if 'symbol' in data:        a.symbol         = data['symbol']
    if 'quantity' in data:      a.quantity       = float(data['quantity'])
    if 'unitPrice' in data:     a.unit_price     = float(data['unitPrice'])
    if 'purchasePrice' in data: a.purchase_price = float(data['purchasePrice'])
    if 'currency' in data:      a.currency       = data['currency']
    if 'lastUpdated' in data:   a.last_updated   = data['lastUpdated']
    db.session.commit()
    return jsonify(a.to_dict())


@app.route('/api/assets/<int:asset_id>', methods=['DELETE'])
def delete_asset(asset_id):
    a = Asset.query.get_or_404(asset_id)
    db.session.delete(a)
    db.session.commit()
    return jsonify({'ok': True})


# ── Income ────────────────────────────────────────────────────────────────────

@app.route('/api/income', methods=['POST'])
def add_income():
    data = request.get_json(force=True)
    i = Income(person=data['person'], name=data['name'], amount=float(data['amount']))
    db.session.add(i)
    db.session.commit()
    return jsonify(i.to_dict()), 201


@app.route('/api/income/<int:inc_id>', methods=['PUT'])
def update_income(inc_id):
    i = Income.query.get_or_404(inc_id)
    data = request.get_json(force=True)
    if 'person' in data: i.person = data['person']
    if 'name'   in data: i.name   = data['name']
    if 'amount' in data: i.amount = float(data['amount'])
    db.session.commit()
    return jsonify(i.to_dict())


@app.route('/api/income/<int:inc_id>', methods=['DELETE'])
def delete_income(inc_id):
    i = Income.query.get_or_404(inc_id)
    db.session.delete(i)
    db.session.commit()
    return jsonify({'ok': True})


# ── Expenses ──────────────────────────────────────────────────────────────────

@app.route('/api/expenses', methods=['POST'])
def add_expense():
    data = request.get_json(force=True)
    e = Expense(category=data['category'], name=data['name'], amount=float(data['amount']))
    db.session.add(e)
    db.session.commit()
    return jsonify(e.to_dict()), 201


@app.route('/api/expenses/<int:exp_id>', methods=['PUT'])
def update_expense(exp_id):
    e = Expense.query.get_or_404(exp_id)
    data = request.get_json(force=True)
    if 'category' in data: e.category = data['category']
    if 'name'     in data: e.name     = data['name']
    if 'amount'   in data: e.amount   = float(data['amount'])
    db.session.commit()
    return jsonify(e.to_dict())


@app.route('/api/expenses/<int:exp_id>', methods=['DELETE'])
def delete_expense(exp_id):
    e = Expense.query.get_or_404(exp_id)
    db.session.delete(e)
    db.session.commit()
    return jsonify({'ok': True})


# ── Debts ─────────────────────────────────────────────────────────────────────

@app.route('/api/debts', methods=['POST'])
def add_debt():
    data = request.get_json(force=True)
    d = Debt(name=data['name'], amount=float(data['amount']), currency=data.get('currency', 'EUR'))
    db.session.add(d)
    db.session.commit()
    return jsonify(d.to_dict()), 201


@app.route('/api/debts/<int:debt_id>', methods=['PUT'])
def update_debt(debt_id):
    d = Debt.query.get_or_404(debt_id)
    data = request.get_json(force=True)
    if 'name'     in data: d.name     = data['name']
    if 'amount'   in data: d.amount   = float(data['amount'])
    if 'currency' in data: d.currency = data['currency']
    db.session.commit()
    return jsonify(d.to_dict())


@app.route('/api/debts/<int:debt_id>', methods=['DELETE'])
def delete_debt(debt_id):
    d = Debt.query.get_or_404(debt_id)
    db.session.delete(d)
    db.session.commit()
    return jsonify({'ok': True})


# ── Mortgage ──────────────────────────────────────────────────────────────────

@app.route('/api/mortgage', methods=['PUT'])
def update_mortgage():
    data = request.get_json(force=True)
    mc = MortgageConfig.query.first()
    if not mc:
        mc = MortgageConfig()
        db.session.add(mc)
    if 'current' in data and 'amount' in data['current']:
        mc.current_amount = float(data['current']['amount'])
    if 'bridge' in data:
        b = data['bridge']
        if 'amount'     in b: mc.bridge_amount      = float(b['amount'])
        if 'startMonth' in b: mc.bridge_start_month = b['startMonth']
        if 'duration'   in b: mc.bridge_duration    = int(b['duration'])
    db.session.commit()
    return jsonify(_get_mortgage())


# ── Veldhoven ─────────────────────────────────────────────────────────────────

@app.route('/api/veldhoven', methods=['PUT'])
def update_veldhoven():
    data = request.get_json(force=True)
    vc = VeldhovenConfig.query.first()
    if not vc:
        vc = VeldhovenConfig()
        db.session.add(vc)
    field_map = {
        'grondkosten': 'grondkosten', 'aanneemsom': 'aanneemsom',
        'meerwerkBase': 'meerwerk_base', 'mortgageMain': 'mortgage_main',
        'mortgageBridge': 'mortgage_bridge', 'financingCosts': 'financing_costs',
        'otherCosts': 'other_costs', 'sanitairTotal': 'sanitair_total',
        'keukenTotal': 'keuken_total', 'eindhovenSalePrice': 'eindhoven_sale_price',
        'eindhovenMortgageBalance': 'eindhoven_mortgage_balance',
    }
    for key, attr in field_map.items():
        if key in data:
            setattr(vc, attr, float(data[key]))
    db.session.commit()
    return jsonify(_get_veldhoven())


@app.route('/api/veldhoven/options/<int:opt_id>', methods=['PUT'])
def update_veldhoven_option(opt_id):
    o = VeldhovenOption.query.get_or_404(opt_id)
    data = request.get_json(force=True)
    if 'code'   in data: o.code    = data['code']
    if 'descEN' in data: o.desc_en = data['descEN']
    if 'descTR' in data: o.desc_tr = data['descTR']
    if 'price'  in data: o.price   = float(data['price'])
    db.session.commit()
    return jsonify(o.to_dict())


# ── Exchange rate proxy ───────────────────────────────────────────────────────

@app.route('/api/exchange')
def exchange_rate():
    """Forward TRY/EUR rate request through local proxy.py on :8421."""
    try:
        target = 'https://api.frankfurter.dev/v1/latest?from=TRY&to=EUR'
        proxy_url = f'http://127.0.0.1:8421/{target}'
        with urllib.request.urlopen(proxy_url, timeout=8) as resp:
            data = _json.loads(resp.read())
        return jsonify(data)
    except Exception as exc:
        return jsonify({'error': str(exc)}), 502


# ─────────────────────────────────────────────────────────────────────────────

if __name__ == '__main__':
    app.run(debug=True, port=5001)
