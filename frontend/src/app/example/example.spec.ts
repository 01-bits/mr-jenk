import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Example } from './example';

describe('Example', () => {
  let component: Example;
  let fixture: ComponentFixture<Example>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Example],
    }).compileComponents();

    fixture = TestBed.createComponent(Example);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});


describe("gzzzzzzgzzzzz", () => {
  it("shoud run", () => {
    expect(true).toBeTruthy();
  })
})


it("should create without describe", () => {
  TestBed.configureTestingModule({});
  const fixture = TestBed.createComponent(Example);
  const component = fixture.componentInstance;
  expect(component).toBeTruthy();
})
