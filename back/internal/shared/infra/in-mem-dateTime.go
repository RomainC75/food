package shared_infra

import (
	"time"
)

type InMemDateTime struct {
	nows []time.Time
}

func NewInMemDateTime() *InMemDateTime {
	return &InMemDateTime{
		nows: make([]time.Time, 0, 10),
	}
}

func (imdt *InMemDateTime) Now() time.Time {
	if len(imdt.nows) == 0 {
		return time.Time{}
	}
	now := imdt.nows[0]
	imdt.nows = imdt.nows[1:]
	return now
}

func (imdt *InMemDateTime) SetNow(now time.Time) *InMemDateTime {
	imdt.nows = append(imdt.nows, now)
	return imdt
}

func (imdt *InMemDateTime) SetNows(nows []time.Time) *InMemDateTime {
	if len(nows) > 10 {
		imdt.nows = make([]time.Time, 0, len(nows))
	}
	imdt.nows = append(imdt.nows, nows...)
	return imdt
}
