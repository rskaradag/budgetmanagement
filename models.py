from flask_sqlalchemy import SQLAlchemy

db = SQLAlchemy()


class MortgageConfig(db.Model):
    __tablename__ = 'mortgage_config'
    id = db.Column(db.Integer, primary_key=True)
    current_amount = db.Column(db.Float, nullable=False, default=0)
    bridge_amount = db.Column(db.Float, nullable=False, default=0)
    bridge_start_month = db.Column(db.String(7), nullable=False, default='')
    bridge_duration = db.Column(db.Integer, nullable=False, default=0)

    def to_dict(self):
        return {
            'current': {'amount': self.current_amount},
            'bridge': {
                'amount': self.bridge_amount,
                'startMonth': self.bridge_start_month,
                'duration': self.bridge_duration,
            }
        }


class MortgagePhase(db.Model):
    __tablename__ = 'mortgage_phases'
    id = db.Column(db.Integer, primary_key=True)
    sort_order = db.Column(db.Integer, nullable=False, default=0)
    from_month = db.Column(db.String(7), nullable=False)
    structureel = db.Column(db.Float, nullable=False)
    label_en = db.Column(db.String(200), nullable=False, default='')
    label_tr = db.Column(db.String(200), nullable=False, default='')

    def to_dict(self):
        return {
            'from': self.from_month,
            'structureel': self.structureel,
            'labelEN': self.label_en,
            'labelTR': self.label_tr,
        }


class Asset(db.Model):
    __tablename__ = 'assets'
    id = db.Column(db.Integer, primary_key=True)
    type = db.Column(db.String(20), nullable=False)
    name = db.Column(db.String(100), nullable=False)
    symbol = db.Column(db.String(20), default='')
    quantity = db.Column(db.Float, nullable=False, default=1)
    unit_price = db.Column(db.Float, nullable=False, default=0)
    purchase_price = db.Column(db.Float, nullable=False, default=0)
    currency = db.Column(db.String(3), nullable=False, default='EUR')
    last_updated = db.Column(db.String(100), default='manual')

    def to_dict(self):
        return {
            'id': self.id,
            'type': self.type,
            'name': self.name,
            'symbol': self.symbol or '',
            'quantity': self.quantity,
            'unitPrice': self.unit_price,
            'purchasePrice': self.purchase_price,
            'currency': self.currency,
            'lastUpdated': self.last_updated or '',
        }


class Income(db.Model):
    __tablename__ = 'income'
    id = db.Column(db.Integer, primary_key=True)
    person = db.Column(db.String(50), nullable=False)
    name = db.Column(db.String(100), nullable=False)
    amount = db.Column(db.Float, nullable=False)

    def to_dict(self):
        return {
            'id': self.id,
            'person': self.person,
            'name': self.name,
            'amount': self.amount,
        }


class Expense(db.Model):
    __tablename__ = 'expenses'
    id = db.Column(db.Integer, primary_key=True)
    category = db.Column(db.String(50), nullable=False)
    name = db.Column(db.String(100), nullable=False)
    amount = db.Column(db.Float, nullable=False)

    def to_dict(self):
        return {
            'id': self.id,
            'category': self.category,
            'name': self.name,
            'amount': self.amount,
        }


class Debt(db.Model):
    __tablename__ = 'debts'
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    amount = db.Column(db.Float, nullable=False)
    currency = db.Column(db.String(3), nullable=False, default='EUR')

    def to_dict(self):
        return {
            'id': self.id,
            'name': self.name,
            'amount': self.amount,
            'currency': self.currency,
        }


class VeldhovenConfig(db.Model):
    __tablename__ = 'veldhoven'
    id = db.Column(db.Integer, primary_key=True)
    grondkosten = db.Column(db.Float, default=0)
    aanneemsom = db.Column(db.Float, default=0)
    meerwerk_base = db.Column(db.Float, default=0)
    mortgage_main = db.Column(db.Float, default=0)
    mortgage_bridge = db.Column(db.Float, default=0)
    financing_costs = db.Column(db.Float, default=0)
    other_costs = db.Column(db.Float, default=0)
    sanitair_total = db.Column(db.Float, default=0)
    keuken_total = db.Column(db.Float, default=0)
    eindhoven_sale_price = db.Column(db.Float, default=0)
    eindhoven_mortgage_balance = db.Column(db.Float, default=0)

    def to_dict(self):
        return {
            'grondkosten': self.grondkosten,
            'aanneemsom': self.aanneemsom,
            'meerwerkBase': self.meerwerk_base,
            'mortgageMain': self.mortgage_main,
            'mortgageBridge': self.mortgage_bridge,
            'financingCosts': self.financing_costs,
            'otherCosts': self.other_costs,
            'sanitairTotal': self.sanitair_total,
            'keukenTotal': self.keuken_total,
            'eindhovenSalePrice': self.eindhoven_sale_price,
            'eindhovenMortgageBalance': self.eindhoven_mortgage_balance,
        }


class VeldhovenOption(db.Model):
    __tablename__ = 'veldhoven_options'
    id = db.Column(db.Integer, primary_key=True)
    code = db.Column(db.String(50), nullable=False)
    desc_en = db.Column(db.String(300), nullable=False, default='')
    desc_tr = db.Column(db.String(300), nullable=False, default='')
    price = db.Column(db.Float, nullable=False, default=0)

    def to_dict(self):
        return {
            'id': self.id,
            'code': self.code,
            'descEN': self.desc_en,
            'descTR': self.desc_tr,
            'price': self.price,
        }
